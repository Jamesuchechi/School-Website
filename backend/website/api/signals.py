import logging
from django.db.models.signals import pre_save, post_save
from django.dispatch import receiver
from .models import Payment, Enrollment

logger = logging.getLogger(__name__)


@receiver(pre_save, sender=Payment)
def cache_old_status(sender, instance, **kwargs):
    """
    Store the old status before saving so we can detect changes in post_save.
    """
    if instance.pk:
        try:
            instance._old_status = Payment.objects.get(pk=instance.pk).status
        except Payment.DoesNotExist:
            instance._old_status = None
    else:
        instance._old_status = None


@receiver(post_save, sender=Payment)
def handle_payment_status_change(sender, instance, created, **kwargs):
    """
    Handle actions when payment status changes.
    """
    old_status = getattr(instance, "_old_status", None)
    new_status = instance.status
    order = instance.order

    if old_status == new_status:
        return  # No status change → no action

    logger.info(
        f"Payment {instance.id} status changed for order {order.id}: "
        f"{old_status} → {new_status}"
    )

    # ✅ Payment success
    if new_status == "success" and order.status != "paid":
        order.status = "paid"
        order.save(update_fields=["status"])
        logger.info(f"Order {order.id} marked as paid.")

        if order.order_type == "course" and order.course:
            enrollment, created = Enrollment.objects.get_or_create(
                user=order.user, course=order.course
            )
            if created:
                order.course.enrolled_count += 1
                order.course.save(update_fields=["enrolled_count"])
                logger.info(
                    f"User {order.user.id} enrolled in course {order.course.id}."
                )
            else:
                logger.warning(
                    f"User {order.user.id} was already enrolled in course {order.course.id}."
                )

        elif order.order_type == "product" and order.product:
            if order.product.stock_quantity >= order.quantity:
                order.product.stock_quantity -= order.quantity
                order.product.save(update_fields=["stock_quantity"])
                logger.info(
                    f"Product {order.product.id} stock reduced by {order.quantity}."
                )
            else:
                logger.error(
                    f"Insufficient stock for product {order.product.id}: "
                    f"needed {order.quantity}, available {order.product.stock_quantity}."
                )

        elif order.order_type == "event" and order.event:
            if (
                order.event.max_attendees is None
                or order.event.current_attendees < order.event.max_attendees
            ):
                order.event.current_attendees += 1
                order.event.save(update_fields=["current_attendees"])
                logger.info(
                    f"User {order.user.id} registered for event {order.event.id}."
                )
            else:
                logger.error(
                    f"Event {order.event.id} is full. User {order.user.id} not registered."
                )

    # ✅ Payment refunded
    elif new_status == "refunded" and order.status != "refunded":
        order.status = "refunded"
        order.save(update_fields=["status"])
        logger.info(f"Order {order.id} marked as refunded.")

        if order.order_type == "course" and order.course:
            enrollment = Enrollment.objects.filter(
                user=order.user, course=order.course
            ).first()
            if enrollment:
                enrollment.delete()
                order.course.enrolled_count = max(
                    0, order.course.enrolled_count - 1
                )
                order.course.save(update_fields=["enrolled_count"])
                logger.info(
                    f"Enrollment removed for user {order.user.id} from course {order.course.id}."
                )
            else:
                logger.warning(
                    f"No enrollment found for user {order.user.id} in course {order.course.id} to refund."
                )

        elif order.order_type == "product" and order.product:
            order.product.stock_quantity += order.quantity
            order.product.save(update_fields=["stock_quantity"])
            logger.info(
                f"Product {order.product.id} stock restored by {order.quantity}."
            )

        elif order.order_type == "event" and order.event:
            if order.event.current_attendees > 0:
                order.event.current_attendees -= 1
                order.event.save(update_fields=["current_attendees"])
                logger.info(
                    f"User {order.user.id} unregistered from event {order.event.id}."
                )
            else:
                logger.warning(
                    f"Event {order.event.id} had no attendees to remove for refund."
                )

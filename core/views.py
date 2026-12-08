from django.shortcuts import render, redirect
from django.contrib import messages
from django.conf import settings
from django.core.mail import send_mail
import logging

from .forms import ContactMessageForm

logger = logging.getLogger(__name__)


def home(request):
    form = ContactMessageForm()

    return render(request, "home.html", {
        "contact_form": form
    })


def contact_submit(request):

    if request.method != "POST":
        return redirect("home")

    form = ContactMessageForm(request.POST)

    if form.is_valid():
        # Save the enquiry to the database
        enquiry = form.save()

        # Prepare the email notification
        subject = f"New Website Enquiry from {enquiry.full_name}"

        email_body = f"""
A new enquiry has been submitted through the ForwardCircuit website.

CUSTOMER DETAILS
----------------
Name: {enquiry.full_name}
Email: {enquiry.email}
Phone: {enquiry.phone_number or 'Not provided'}
Service: {enquiry.get_service_display()}

MESSAGE
-------
{enquiry.message}

----------------
Submitted: {enquiry.created_at}

Please follow up with this customer.
ForwardCircuit Technologies
"""

        # Send the notification email
        try:
            send_mail(
                subject=subject,
                message=email_body,
                from_email=settings.DEFAULT_FROM_EMAIL,
                recipient_list=[
                    settings.CONTACT_NOTIFICATION_EMAIL
                ],
                fail_silently=False,
            )

        except Exception:
            # Keep the saved enquiry even if email delivery fails
            logger.exception(
                "Failed to send contact enquiry notification email."
            )

        # Keep the existing website success notification
        messages.success(
            request,
            "Thank you for contacting ForwardCircuit Technologies! "
            "Your enquiry has been received. We will be in touch."
        )

        return redirect("home")

    return render(request, "home.html", {
        "contact_form": form
    })

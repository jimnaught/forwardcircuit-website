from django import forms
from .models import ContactMessage


class ContactMessageForm(forms.ModelForm):

    class Meta:
        model = ContactMessage

        fields = [
            "full_name",
            "email",
            "service",
            "phone_number",
            "message",
        ]

        widgets = {
            "full_name": forms.TextInput(attrs={
                "class": "form-control",
                "placeholder": "Enter your full name",
            }),

            "email": forms.EmailInput(attrs={
                "class": "form-control",
                "placeholder": "Enter your email address",
            }),
            "phone_number": forms.TextInput(attrs={
                "class": "form-control",
                "placeholder": "Enter your phone number (e.g. +263...)",
                "type": "tel",
            }),

            "service": forms.Select(attrs={
                "class": "form-select",
            }),

            "message": forms.Textarea(attrs={
                "class": "form-control",
                "placeholder": "Tell us about your project or enquiry...",
                "rows": 5,
            }),
        }

        labels = {
            "full_name": "Full Name",
            "email": "Email Address",
            "service": "Service of Interest",
            "phone_number": "Phone Number (Optional)",
            "message": "Your Message",
        }

        help_texts = {
            "message": "Please provide enough detail to help us understand your enquiry."
        }
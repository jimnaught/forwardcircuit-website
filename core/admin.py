from django.contrib import admin
from .models import ContactMessage


@admin.register(ContactMessage)
class ContactMessageAdmin(admin.ModelAdmin):

    list_display = (
        "full_name",
        "email",
        "phone_number",
        "service",
        "is_read",
        "created_at",
    )

    list_filter = (
        "service",
        "is_read",
        "created_at",
    )

    search_fields = (
        "full_name",
        "email",
        "message",
    )

    readonly_fields = ("created_at",)

    list_per_page = 20

    ordering = ("-created_at",)
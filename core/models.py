from django.db import models


class ContactMessage(models.Model):

    SERVICE_CHOICES = [
        ("software", "Software Development"),
        ("mobile", "Mobile Application Development"),
        ("data", "Data Analytics & Business Intelligence"),
        ("ai", "AI & Machine Learning"),
        ("automation", "Automation & Integration"),
        ("consulting", "Technology Consulting"),
        ("other", "Other Enquiry"),
    ]

    full_name = models.CharField(max_length=150)

    email = models.EmailField()

    phone_number = models.CharField(
        max_length=30,
        blank=True
    )

    service = models.CharField(
        max_length=30,
        choices=SERVICE_CHOICES
    )

    message = models.TextField()

    is_read = models.BooleanField(default=False)

    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]
        verbose_name = "Contact Message"
        verbose_name_plural = "Contact Messages"

    def __str__(self):
        return f"{self.full_name} - {self.email}"
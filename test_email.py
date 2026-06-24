import sys
import os
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from dotenv import load_dotenv

os.chdir('backend')
load_dotenv()

EMAIL_USER = os.getenv("EMAIL_HOST_USER")
EMAIL_PASS = os.getenv("EMAIL_HOST_PASSWORD")
# Set a fallback email if none is provided, or we can prompt
TO_EMAIL = "manojgajula42@gmail.com" # Using the email I saw in the DB for manoj

print(f"Loaded EMAIL_USER: {EMAIL_USER}")
print(f"Loaded EMAIL_PASS: {'*' * len(EMAIL_PASS) if EMAIL_PASS else 'NONE'}")

if not EMAIL_USER or not EMAIL_PASS:
    print("Error: EMAIL_HOST_USER or EMAIL_HOST_PASSWORD not set in backend/.env")
    sys.exit(1)

msg = MIMEMultipart()
msg['From'] = EMAIL_USER
msg['To'] = TO_EMAIL
msg['Subject'] = "Test Email from UpLift 360"

html_content = "<h3>This is a test email to verify SMTP configuration.</h3>"
msg.attach(MIMEText(html_content, "html"))

print("\n--- Attempting to send via port 587 (STARTTLS) ---")
try:
    with smtplib.SMTP("smtp.gmail.com", 587) as smtp:
        smtp.set_debuglevel(1)
        smtp.ehlo()
        smtp.starttls()
        smtp.ehlo()
        smtp.login(EMAIL_USER, EMAIL_PASS)
        smtp.send_message(msg)
    print("\n✅ SUCCESS: Email sent via port 587 STARTTLS!")
except Exception as e:
    print(f"\n❌ FAILED via 587 STARTTLS: {e}")
    import traceback
    traceback.print_exc()

print("\n--- Attempting to send via port 465 (SSL) ---")
try:
    with smtplib.SMTP_SSL("smtp.gmail.com", 465) as smtp:
        smtp.set_debuglevel(1)
        smtp.login(EMAIL_USER, EMAIL_PASS)
        smtp.send_message(msg)
    print("\n✅ SUCCESS: Email sent via port 465 SSL!")
except Exception as e:
    print(f"\n❌ FAILED via 465 SSL: {e}")
    import traceback
    traceback.print_exc()


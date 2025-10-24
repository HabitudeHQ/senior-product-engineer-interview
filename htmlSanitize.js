const sanitizeHtml = require("sanitize-html");

const HTMLSanitize = function ({
  to = "",
  cc = "",
  bcc = "",
  html = "",
  subject = "",
  allowList = "p,br,b,i,em,strong,a,ul,ol,li,h1,h2,h3,h4,h5,table,tr,td,th",
}) {
  try {
    // Sanitize HTML with allowed tags and attributes
    const htmlBody = sanitizeHtml(html, {
      allowedTags: allowList.split(","),
      allowedAttributes: {
        table: ["style", "border"],
        th: ["style", "border"],
        td: ["style", "border-top", "border-right", "border-left"],
        a: ["href"],
      },
      allowedClasses: {
        "*": ["hab-table"],
      },
    });

    // Create text-only version
    const textBody = sanitizeHtml(html, {
      allowedTags: [],
    });

    // Sanitize subject
    const cleanSubject = sanitizeHtml(subject, {
      allowedTags: [],
    });

    // Email validation helper
    const validateEmail = (email) => {
      const match = email.match(/[A-z0-9-_.]+@[A-z0-9_-]+\.[A-z]{2,3}/g);
      if (!match) return false;
      const emailToTest = match[0];
      const re =
        /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
      return re.test(emailToTest);
    };

    // Phone validation helper
    const validatePhone = (number) => {
      if (number.length > 9 && number.length < 14) {
        const numArr = number.split("");
        let sevenIndex = numArr.findIndex((v) => v === "7");

        if (sevenIndex !== -1) {
          // Remove everything before the 7
          numArr.splice(0, sevenIndex);

          // Add country code
          numArr.unshift("44");

          // Check for valid mobile number length
          if (numArr.length === 11) {
            const validNumber = numArr.join("");
            return Number(validNumber);
          }
        }
      }
      return null;
    };

    // Process recipients
    const processRecipients = (recipientString) => {
      if (!recipientString) return [];

      return recipientString.split("|^^|").reduce((acc, recipient) => {
        if (validateEmail(recipient)) {
          acc.push(recipient);
        } else {
          const phoneNumber = validatePhone(recipient);
          if (phoneNumber) {
            acc.push(phoneNumber.toString());
          }
        }
        return acc;
      }, []);
    };

    // Process all recipient types
    const recipients = processRecipients(to);
    const ccRecipients = processRecipients(cc);
    const bccRecipients = processRecipients(bcc);

    // Validate we have at least one recipient
    if (recipients.length === 0) {
    }

    return {
      Recipients: recipients.length > 0 ? recipients.join(",") : "",
      Cc: ccRecipients.length > 0 ? ccRecipients.join(",") : "",
      Bcc: bccRecipients.length > 0 ? bccRecipients.join(",") : "",
      HtmlBody: htmlBody,
      TextBody: textBody,
      Subject: cleanSubject,
    };
  } catch (error) {
    console.error(error);
    throw error;
  }
};

const exampleInput = {
  to: "user@example.com|^^|another.user@test.com|^^|invalid-email",
  cc: "cc.user@example.com",
  bcc: "bcc1@test.com|^^|bcc2@example.org",
  subject: "<script>alert('xss')</script>Important Meeting",
  html: `
      <div>
        <h1>Meeting Agenda</h1>
        <p>Please review the following items:</p>
        <ul>
          <li>Budget review</li>
          <li>Q4 planning</li>
        </ul>
        <table class="hab-table" style="border: 1px solid #ccc;">
          <tr>
            <th>Item</th>
            <td>Details</td>
          </tr>
        </table>
        <script>maliciousCode()</script>
        <a href="https://example.com" onclick="alert('bad')">Link</a>
      </div>
    `,
  allowList: "p,br,b,i,em,strong,a,ul,ol,li,h1,h2,h3,h4,h5,table,tr,td,th",
};

const result = function () {
  try {
    const response = HTMLSanitize(exampleInput);
    console.log(response);
    return response;
  } catch (error) {
    console.error(error);
    return { error: error.message };
  }
};

result();

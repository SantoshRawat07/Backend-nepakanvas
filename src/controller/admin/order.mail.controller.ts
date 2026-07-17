import { IOrders } from "../../models/orders.model";
import { transporter } from "../../utils/Mail";

export const ordermailController = async (userdata: IOrders): Promise<void> => {
  try {
    const formattedDeadline = new Date(userdata.Deadline).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
    
    const formattedBudget = new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(userdata.Budget);

    const imageArray = userdata.photos?.photo || [];
    
    const imagesHtml = imageArray.length > 0
      ? imageArray.map((img) => `
            <div style="margin-bottom: 15px; border-radius: 4px; overflow: hidden; border: 1px solid #e5e7eb;">
              <img src="${img.url}" alt="Attachment" style="max-width: 100%; height: auto; display: block;" />
            </div>`
          ).join("") // Added .join("") to prevent commas showing up between images in the HTML
      : `<p style="color: #6b7280; font-style: italic; margin: 0;">No attachments uploaded.</p>`;

    await transporter.sendMail({
      from: `"Portfolio Order System" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_USER,
      replyTo: userdata.Email,
      subject: `📦 New Order Submission from ${userdata.FullName}`,
      html: `
      <div style="font-family: 'Segoe UI', Arial, sans-serif; background-color: #f3f4f6; padding: 40px 20px; color: #1f2937;">
        <div style="max-width: 650px; margin: 0 auto; background-color: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05);">
          
          <div style="background-color: #2563eb; color: #ffffff; padding: 24px; text-align: center;">
            <h2 style="margin: 0; font-size: 20px; font-weight: 600; letter-spacing: 0.5px;">New Project Order Received</h2>
          </div>

          <div style="padding: 30px;">
            <h3 style="margin-top: 0; color: #111827; border-bottom: 1px solid #e5e7eb; padding-bottom: 8px;">Client Details</h3>
            <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
              <tr>
                <td style="padding: 10px 0; font-weight: 600; color: #4b5563; width: 30%;">Client Name:</td>
                <td style="padding: 10px 0; color: #111827;">${userdata.FullName}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; font-weight: 600; color: #4b5563;">Email Address:</td>
                <td style="padding: 10px 0; color: #111827;"><a href="mailto:${userdata.Email}" style="color: #2563eb; text-decoration: none;">${userdata.Email}</a></td>
              </tr>
              <tr>
                <td style="padding: 10px 0; font-weight: 600; color: #4b5563;">Project Size:</td>
                <td style="padding: 10px 0; color: #111827;"><span style="background-color: #eff6ff; color: #1e40af; padding: 4px 8px; border-radius: 4px; font-size: 13px; font-weight: 500;">${userdata.Size}</span></td>
              </tr>
              <tr>
                <td style="padding: 10px 0; font-weight: 600; color: #4b5563;">Budget:</td>
                <td style="padding: 10px 0; color: #059669; font-weight: 600;">${formattedBudget}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; font-weight: 600; color: #4b5563;">Target Deadline:</td>
                <td style="padding: 10px 0; color: #111827;">${formattedDeadline}</td>
              </tr>
            </table>

            <h3 style="color: #111827; border-bottom: 1px solid #e5e7eb; padding-bottom: 8px; margin-top: 30px;">Project Description</h3>
            <div style="background-color: #f9fafb; padding: 20px; border-left: 4px solid #2563eb; border-radius: 0 4px 4px 0; white-space: pre-wrap; line-height: 1.6; color: #374151;">${userdata.Descriptions}</div>

            <h3 style="color: #111827; border-bottom: 1px solid #e5e7eb; padding-bottom: 8px; margin-top: 30px;">Attached References</h3>
            <div style="margin-top: 15px;">
              ${imagesHtml}
            </div>
          </div>

          <div style="background-color: #f9fafb; padding: 20px; text-align: center; color: #6b7280; font-size: 12px; border-top: 1px solid #e5e7eb;">
            This notification was generated automatically by your Portfolio CRM system.
          </div>

        </div>
      </div>
      `,
    });
  } catch (error) {
    console.error("Failed to send order notification email:", error);
  }
};
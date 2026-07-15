

import { Request, Response } from "express";
import nodemailer from "nodemailer";
import asyncHandler from "../../utils/AsyncHandler";
import sendResponse from "../../utils/AppRes";
import z from "zod";
import { form2Schema } from "../../types/validation";


export type userbody =  z.infer<typeof form2Schema>;

export const ordermailController =async(userdata:userbody)=>{
  const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS,
            },
        });

        await transporter.sendMail({
            from: `"Portfolio Contact Form" <${process.env.EMAIL_USER}>`,
            to: process.env.EMAIL_USER,
            replyTo: userdata.Email,
            subject: `New Order Form`,
            html: `
      <div style="font-family:Arial,sans-serif;background:#f5f5f5;padding:30px;">
        <div style="max-width:700px;margin:auto;background:#fff;border-radius:8px;overflow:hidden;border:1px solid #ddd;">

          <div style="background:#2563eb;color:#fff;padding:20px;text-align:center;">
            <h2>New Contact Form Submission</h2>
          </div>

          <div style="padding:30px;">

            <table style="width:100%;border-collapse:collapse;">
              <tr>
                <td style="padding:10px;font-weight:bold;">Name</td>
                <td style="padding:10px;">${userdata.FullName}</td>
              </tr>

              <tr>
                <td style="padding:10px;font-weight:bold;">Email</td>
                <td style="padding:10px;">${userdata.Email}</td>
              </tr>

              <tr>
                <td style="padding:10px;font-weight:bold;">Phone</td>
                <td style="padding:10px;">${userdata.Budget}</td>
              </tr>

              <tr>
                <td style="padding:10px;font-weight:bold;">Subject</td>
                <td style="padding:10px;">${userdata.Deadline}</td>
              </tr>

             
            </table>

            <hr style="margin:30px 0;" />

            <h3>Message</h3>

            <div style="background:#f8f9fa;padding:20px;border-left:4px solid #2563eb;white-space:pre-wrap;">
              ${userdata.Descriptions}
            </div>

          </div>

          <div style="padding:15px;text-align:center;color:#777;font-size:13px;">
            This email was sent from your portfolio contact form.
          </div>

        </div>
      </div>
      `,
        });

}
   

      

        

       


import jsPDF from "jspdf";
import type { ResumeAnalysis } from "../services/resumeAnalysis.service";
import { toast } from "sonner";

type ResumeItem = {
  type: "heading" | "body" | "bullet" | "strong";
  text: string;
};

export const generateResumeReport = (
  analysis: ResumeAnalysis,
  originalFile?: File
): void => {
  try {
    if (
      originalFile &&
      !["pdf", "docx"].includes(
        originalFile.name.split(".").pop()?.toLowerCase() || ""
      )
    ) {
      toast.error("Only PDF and DOCX resumes are supported.");
      return;
    }

    const doc = new jsPDF("p", "mm", "a4");

    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();

    const margin = 14;
    const contentWidth = pageWidth - margin * 2;
    const footerSpace = 13;

    const name = analysis.fullName?.trim() || "Candidate";

    const contact = [
      analysis.email,
      analysis.phone,
    ]
      .filter(Boolean)
      .join(" | ");

    const items: ResumeItem[] = [];

    if (analysis.summary?.trim()) {
      items.push({
        type: "heading",
        text: "PROFESSIONAL SUMMARY",
      });
      items.push({
        type: "body",
        text: analysis.summary.trim(),
      });
    }

    if (analysis.skills?.length) {
      items.push({
        type: "heading",
        text: "TECHNICAL SKILLS",
      });
      items.push({
        type: "body",
        text: analysis.skills.join(" • "),
      });
    }

    if (analysis.experience?.length) {
      items.push({
        type: "heading",
        text: "WORK EXPERIENCE",
      });

      analysis.experience.forEach((experience) => {
        items.push({
          type: "strong",
          text: [
            experience.role,
            experience.company,
          ]
            .filter(Boolean)
            .join(" | "),
        });

        if (experience.duration) {
          items.push({
            type: "body",
            text: experience.duration,
          });
        }

        if (experience.description?.trim()) {
          items.push({
            type: "bullet",
            text: experience.description.trim(),
          });
        }
      });
    }

    if (analysis.education?.length) {
      items.push({
        type: "heading",
        text: "EDUCATION",
      });

      analysis.education.forEach((education) => {
        items.push({
          type: "strong",
          text: education.degree || "Education",
        });

        const details = [
          education.institution,
          education.year,
        ]
          .filter(Boolean)
          .join(" | ");

        if (details) {
          items.push({
            type: "body",
            text: details,
          });
        }
      });
    }

    if (analysis.strengths?.length) {
      items.push({
        type: "heading",
        text: "KEY HIGHLIGHTS",
      });

      analysis.strengths.forEach((strength) => {
        items.push({
          type: "bullet",
          text: strength,
        });
      });
    }

    const headerBottom = contact ? 34 : 28;
    const contentTop = headerBottom + 5;

    // Consistent line height and natural word spacing.
    const getLineHeight = (size: number) => size * 0.48;

    const measureContent = (size: number) => {
      let height = 0;

      items.forEach((item) => {
        if (item.type === "heading") {
          height += size * 0.55 + 3.5;
          return;
        }

        doc.setFont(
          "helvetica",
          item.type === "strong" ? "bold" : "normal"
        );
        doc.setFontSize(size);

        const indent = item.type === "bullet" ? 5 : 0;
        const lines = doc.splitTextToSize(
          item.text,
          contentWidth - indent
        );

        height += lines.length * getLineHeight(size) + 1.8;
      });

      return height;
    };

    let fontSize = 9.5;

    while (
      fontSize >= 7 &&
      contentTop + measureContent(fontSize) >
        pageHeight - footerSpace - 5
    ) {
      fontSize -= 0.25;
    }

    if (
      contentTop + measureContent(fontSize) >
      pageHeight - footerSpace - 5
    ) {
      toast.error(
        "This resume contains too much content for one page. Please shorten it before downloading."
      );
      return;
    }

    // Candidate name.
    doc.setTextColor(15, 23, 42);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(19);

    const nameLines = doc.splitTextToSize(name, contentWidth);
    doc.text(nameLines, margin, 17);

    let y = 17 + nameLines.length * 7;

    // Contact details.
    if (contact) {
      doc.setFont("helvetica", "normal");
      doc.setFontSize(8.5);
      doc.setTextColor(71, 85, 105);

      const contactLines = doc.splitTextToSize(
        contact,
        contentWidth
      );

      doc.text(contactLines, margin, y);
      y += contactLines.length * 4;
    }

    // Header divider.
    y += 2;

    doc.setDrawColor(203, 213, 225);
    doc.setLineWidth(0.4);
    doc.line(margin, y, pageWidth - margin, y);

    y += 6;

    // Resume content.
    items.forEach((item) => {
      if (item.type === "heading") {
        y += 2;

        doc.setFont("helvetica", "bold");
        doc.setFontSize(fontSize + 1);
        doc.setTextColor(29, 78, 216);

        doc.text(item.text, margin, y);

        y += fontSize * 0.55 + 2;

        doc.setDrawColor(219, 234, 254);
        doc.setLineWidth(0.3);
        doc.line(margin, y - 1, pageWidth - margin, y - 1);

        return;
      }

      const isBullet = item.type === "bullet";
      const indent = isBullet ? 5 : 0;

      doc.setFont(
        "helvetica",
        item.type === "strong" ? "bold" : "normal"
      );

      doc.setFontSize(fontSize);
      doc.setTextColor(51, 65, 85);

      const lines = doc.splitTextToSize(
        item.text,
        contentWidth - indent
      );

      if (isBullet) {
        doc.setFillColor(37, 99, 235);
        doc.circle(margin + 1, y - 1, 0.65, "F");
      }

      // Left alignment: do not use justify or character spacing.
      doc.text(lines, margin + indent, y, {
        align: "left",
        charSpace: 0,
        lineHeightFactor: 1.2,
      });

      y += lines.length * getLineHeight(fontSize) + 1.8;
    });

    // HireHub footer.
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8);
    doc.setTextColor(100, 116, 139);

    doc.text(
      "HireHub",
      pageWidth / 2,
      pageHeight - 7,
      { align: "center" }
    );

    const safeName = name
      .replace(/[^a-z0-9]/gi, "_")
      .replace(/^_+|_+$/g, "");

    doc.save(`${safeName || "Candidate"}_Resume.pdf`);

    toast.success("One-page resume downloaded successfully!");
  } catch (error) {
    console.error("Resume PDF generation failed:", error);
    toast.error("Unable to generate the resume PDF.");
  }
};

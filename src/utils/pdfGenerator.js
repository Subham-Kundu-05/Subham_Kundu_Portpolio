import { jsPDF } from 'jspdf';
import { resumeHeader, educationData, resumeRoles } from '../data/resumes.js';

/**
 * Generates an ATS-compliant, single-page PDF resume matching Subham Kundu's exact format.
 * Calibrated vertical line-spacing ensures the content fully covers the full A4 page evenly.
 * @param {string} roleKey - 'backend' | 'fullstack' | 'frontend' | 'aiml' | 'sde'
 * @returns {jsPDF} The generated jsPDF document instance
 */
export const generateResumePDF = (roleKey = 'backend') => {
  const roleData = resumeRoles[roleKey] || resumeRoles.backend;

  // Standard A4: 210mm x 297mm
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  const pageWidth = 210;
  const leftMargin = 14;
  const rightMargin = 196;
  const contentWidth = rightMargin - leftMargin; // 182mm
  const centerX = pageWidth / 2;

  let y = 11.5; // Starting top coordinate

  // Spacing variables calibrated to cover full page
  const lineHeight = 4.02;
  const bulletGap = 1.50;
  const secGap = 4.3;

  // Colors
  const black = [0, 0, 0];
  const charcoal = [30, 30, 30];

  doc.setTextColor(...black);

  // ==========================================
  // HEADER
  // ==========================================
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18.5);
  doc.text(resumeHeader.name, centerX, y, { align: 'center' });
  y += 6.4;

  // Contact line 1: Phone | Email
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.8);
  const contactLine1 = `${resumeHeader.phone} | ${resumeHeader.email}`;
  doc.text(contactLine1, centerX, y, { align: 'center' });
  y += 4.8;

  // Contact line 2: LinkedIn | GitHub | Location
  const contactLine2 = `${resumeHeader.linkedin}   | ${resumeHeader.github} | ${resumeHeader.location}`;
  doc.text(contactLine2, centerX, y, { align: 'center' });
  y += 6.4;

  // Helper function to render a section heading with horizontal line
  const renderSectionHeader = (title) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(...black);
    doc.text(title, leftMargin, y);
    y += 1.3;

    // Draw thin horizontal separator line
    doc.setDrawColor(0, 0, 0);
    doc.setLineWidth(0.35);
    doc.line(leftMargin, y, rightMargin, y);
    y += 4.4;
  };

  // Helper function for bullet points
  const renderBullet = (text, bulletIndent = 3, textIndent = 6.5, maxWidth = contentWidth - 6.5) => {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.4);
    doc.setTextColor(...charcoal);

    // Bullet character
    doc.text('\u2022', leftMargin + bulletIndent, y);

    // Wrapped bullet text
    const lines = doc.splitTextToSize(text, maxWidth);
    doc.text(lines, leftMargin + textIndent, y);
    y += lines.length * lineHeight + bulletGap;
  };

  // ==========================================
  // 1. PROFESSIONAL SUMMARY
  // ==========================================
  renderSectionHeader('Professional Summary');

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.4);
  doc.setTextColor(...charcoal);
  const summaryLines = doc.splitTextToSize(roleData.summary, contentWidth);
  doc.text(summaryLines, leftMargin, y);
  y += summaryLines.length * lineHeight + secGap;

  // ==========================================
  // 2. TECHNICAL SKILLS
  // ==========================================
  renderSectionHeader('Technical Skills');

  roleData.skills.forEach((skill) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.4);
    doc.setTextColor(...black);
    const categoryPrefix = `${skill.category}: `;
    const prefixWidth = doc.getTextWidth(categoryPrefix);

    doc.text(categoryPrefix, leftMargin, y);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.4);
    doc.setTextColor(...charcoal);
    const availableWidthForItems = contentWidth - prefixWidth;

    // Check if the items fit on the single line
    const itemsWidth = doc.getTextWidth(skill.items);
    if (itemsWidth <= availableWidthForItems) {
      doc.text(skill.items, leftMargin + prefixWidth, y);
      y += 4.4;
    } else {
      // Split items with hanging indent
      const splitLines = doc.splitTextToSize(skill.items, availableWidthForItems);
      doc.text(splitLines[0], leftMargin + prefixWidth, y);
      y += lineHeight;
      for (let i = 1; i < splitLines.length; i++) {
        doc.text(splitLines[i], leftMargin + 8, y);
        y += lineHeight;
      }
      y += 0.5;
    }
  });

  y += secGap;

  // ==========================================
  // 3. PROFESSIONAL EXPERIENCE
  // ==========================================
  renderSectionHeader('Professional Experience');

  const exp = roleData.experience;
  // Line 1: Company (Left) and Location | Period (Right)
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.2);
  doc.setTextColor(...black);
  doc.text(exp.company, leftMargin, y);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.4);
  doc.setTextColor(...charcoal);
  doc.text(exp.period, rightMargin, y, { align: 'right' });
  y += 4.3;

  // Line 2: Role Title
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.6);
  doc.setTextColor(...black);
  doc.text(exp.title, leftMargin, y);
  y += 3.9;

  // Experience Bullets
  exp.bullets.forEach((bullet) => {
    renderBullet(bullet, 3, 6.5, contentWidth - 6.5);
  });

  y += secGap;

  // ==========================================
  // 4. PROJECT EXPERIENCE
  // ==========================================
  renderSectionHeader('Project Experience');

  roleData.projects.forEach((proj, pIdx) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.8);
    doc.setTextColor(...black);
    doc.text(proj.name, leftMargin, y);
    y += 4.0;

    proj.bullets.forEach((bullet) => {
      renderBullet(bullet, 3, 6.5, contentWidth - 6.5);
    });

    if (pIdx < roleData.projects.length - 1) {
      y += 2.6;
    }
  });

  y += secGap;

  // ==========================================
  // 5. EDUCATION
  // ==========================================
  renderSectionHeader('Education');

  educationData.forEach((edu, eIdx) => {
    // School Name (Left) + Score/CGPA (Right)
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.8);
    doc.setTextColor(...black);
    doc.text(edu.institution, leftMargin, y);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.4);
    doc.setTextColor(...black);
    doc.text(edu.score, rightMargin, y, { align: 'right' });
    y += 3.9;

    // Subtitle / Board / Year
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.2);
    doc.setTextColor(...charcoal);
    doc.text(edu.degree, leftMargin, y);

    if (eIdx < educationData.length - 1) {
      y += 4.1;
    }
  });

  // Verify that the PDF is strictly 1 single page
  const pageCount = doc.internal.getNumberOfPages();
  if (pageCount > 1) {
    for (let p = pageCount; p > 1; p--) {
      doc.deletePage(p);
    }
  }

  return doc;
};

/**
 * Generates and triggers browser download of the tailored resume PDF.
 * @param {string} roleKey - 'backend' | 'fullstack' | 'frontend' | 'aiml' | 'sde'
 */
export const downloadResumePDF = (roleKey = 'backend') => {
  const roleData = resumeRoles[roleKey] || resumeRoles.backend;
  const doc = generateResumePDF(roleKey);
  doc.save(roleData.fileName);
  return roleData.fileName;
};

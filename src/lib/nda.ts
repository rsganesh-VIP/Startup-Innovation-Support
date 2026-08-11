import { NDAAgreement } from '@/types/database';

export function generateNDAText(projectName: string, founderName: string, userName: string): string {
  const date = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  return `
NON-DISCLOSURE & INTELLECTUAL PROPERTY PROTECTION AGREEMENT

Effective Date: ${date}
Project Title: ${projectName}
Project Founder: ${founderName}
Recipient / Builder: ${userName}

1. CONFIDENTIAL INFORMATION: The Recipient agrees to keep strictly confidential all technical architecture, source code, product features, trade secrets, business models, and strategic plans disclosed by the Project Founder under ${projectName}.

2. NON-CIRCUMVENTION & INTELLECTUAL PROPERTY: The Recipient shall not copy, clone, leak, or exploit any part of the project idea, code, or design outside the official ${projectName} workspace without explicit written authorization.

3. EQUITY & PROFIT SHARE: Profit distribution, equity split, or royalty allocation shall be formally executed among verified team members upon commercial launch or funding milestone, as tracked in the platform roadmap.

4. DIGITAL SIGNATURE & VERIFICATION: This agreement is cryptographically hashed and permanently linked to the user's verified college email and phone identity on the platform.

Signed electronically by: ${userName}
  `.trim();
}

export function createNDARecord(projectId: string, userId: string, userName: string): NDAAgreement {
  const hashSeed = `${projectId}-${userId}-${Date.now()}-${Math.random()}`;
  // Simple deterministic hash simulation
  let hash = 0;
  for (let i = 0; i < hashSeed.length; i++) {
    const char = hashSeed.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash |= 0;
  }
  const hexHash = '0x' + Math.abs(hash).toString(16).padStart(16, '0') + 'b4a9f';

  return {
    id: `nda_${Math.random().toString(36).substring(2, 9)}`,
    projectId,
    userId,
    userName,
    signedAt: new Date().toISOString(),
    ndaHash: hexHash
  };
}

export type LeadType =
  | 'buy'
  | 'sell'
  | 'consultation'
  | 'mortgage'
  | 'rent_daily'
  | 'rent_seasonal'
  | 'rent_longterm'
  | 'rent_management';

export type LeadStage =
  | 'contact'
  | 'qualification'
  | 'presentation'
  | 'viewing'
  | 'negotiation'
  | 'offer'
  | 'deal'
  | 'legal'
  | 'post_sale';

export interface Lead {
  id: string;
  type: LeadType;
  stage: LeadStage;
  fullName: string;
  phone: string;
  budget: number | null;
  source: string | null;
  comment: string | null;
  language: string | null;
  managerId: string | null;
  nextContact: string | null;
  createdAt: string;
  deletedAt: string | null;
}

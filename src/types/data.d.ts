export interface Option {
  id: string;
  text: string;
  exclusive?:boolean;
}

export interface Question {
  id: string;
  title: string;
  type: 'single' | 'multiple';
  options: Option[];
  required?: boolean;
}

export interface SurveyPage {
  id: string;
  question: Question;
}
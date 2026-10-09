export type ShortlistMessageRequest = {
  candidateId: string;
  firstName: string;
  roleTitle: string;
  headline: string;
};

export type ShortlistMessageResult = {
  id: string;
  status: "success";
  model: string;
  subject: string;
  body: string;
};

export type ShortlistMessageError = {
  id: string;
  status: "error";
  code: string;
  message: string;
};

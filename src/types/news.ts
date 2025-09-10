export interface Multimedia {
  url: string;
  type?: string;
  caption?: string;
}

export interface Article {
  _id: string;
  abstract: string;
  web_url: string;
  pub_date: string;
  source: string;
  multimedia?: Multimedia[];
}

import { AxiosRequestConfig } from 'axios';
import { HttpMethods, HttpStatuses, LoggerConfig } from './logger';
import { SerializerConfig } from './serializer';
import { SignerConfig } from './signer';

export type RequestParams = Pick<AxiosRequestConfig, 'params' | 'data'>;

export type RequestConfigParams = Pick<AxiosRequestConfig, 'params' | 'data'> & {
  scopes?: string[];
};

export type RequestConfig = Omit<AxiosRequestConfig, 'baseURL' | 'url'> & {
  baseUrl?: string;
  baseUrlName?: string;
  baseUrlMap?: Record<string, string>;
  url?: number | string;
  urlParts?: (number | string)[];
  scopes?: string[];
  bearerToken?: string;
  apiKey?: string;
  urlencoded?: boolean;
  multipart?: boolean;
  xml?: boolean;
  xmlResponse?: boolean;
  redactedValues?: string[];
};

export type BaseRequestConfig = Pick<
  AxiosRequestConfig,
  'auth' | 'headers' | 'timeout' | 'responseType' | 'adapter'
> & {
  baseUrl?: string;
  baseUrlName?: string;
  baseUrlMap?: Record<string, string>;
  url?: number | string;
  urlParts?: (number | string)[];
  scopes?: string[];
  bearerToken?: string;
  apiKey?: string;
  serializer?: Partial<SerializerConfig>;
  logger?: Partial<LoggerConfig>;
  signer?: Partial<SignerConfig>;
};

export type ResponseConfig = {
  raw?: boolean;
  maxAttempts?: number;
  bulkCallback?: (nextPage: number) => void | Promise<void>;
  errorCallback?: (error: unknown, config: ResponseConfigError) => void | Promise<void>;
  retryErrorCallback?: (error: unknown, config: ResponseConfigRetryError) => void | Promise<void>;
};

export type ResponseConfigError = {
  page: number;
};

export type ResponseConfigRetryError = ResponseConfigError & {
  attempt: number;
  attemptDelay: number;
};

export type Response<T = unknown> = {
  success: boolean;
  data?: T;
  errorCode?: string;
};

export type RawResponse<T = unknown> = {
  success: boolean;
  status: HttpStatuses;
  method: HttpMethods;
  data: T;
};

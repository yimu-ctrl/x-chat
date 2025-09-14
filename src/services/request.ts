"use client";

import { getDefaultStore } from "jotai";
import { jwtAtom, userAtom } from "@/atoms/atoms";

export interface RequestConfig {
  method: "GET" | "POST" | "PUT" | "DELETE";
  headers: Record<string, string>;
  params?: Record<string, any>;
  body?: unknown;
}

export type ResponseData<T = string | ArrayBuffer | JSON> = T;

type Middleware<T = unknown> = (context: T) => Promise<void>;

export interface RequestContext extends RequestConfig {
  url: string;
}

export class HttpClient {
  private baseURL: string;
  private requestMiddlewares: Middleware<RequestContext>[] = [];
  private responseMiddlewares: Middleware<Response>[];

  constructor(baseURL: string) {
    this.baseURL = baseURL;
    this.useRequest(async (ctx) => {
      const token = getDefaultStore().get(jwtAtom);
      if (token) {
        ctx.headers["Authorization"] = `Bearer ${token}`;
      }
    });
    this.responseMiddlewares = [];
    this.useResponse(async (response) => {
      if (response.status === 401) {
        const store = getDefaultStore();
        // clear expired tokens and user info
        store.set(jwtAtom, "");
        store.set(userAtom, null);
        // flag to disconnect wallet on next load
        window.localStorage.setItem("shouldDisconnectWallet", "1");
        // redirect to login page
        window.location.href = "/";
      }
    });
  }

  useRequest(middleware: Middleware<RequestContext>) {
    this.requestMiddlewares.push(middleware);
  }

  useResponse(middleware: Middleware<Response>) {
    this.responseMiddlewares.push(middleware);
  }

  private async runMiddlewares<T>(
    middlewares: Middleware<T>[],
    context: T
  ): Promise<void> {
    for (const middleware of middlewares) {
      await middleware(context);
    }
  }

  private async request<T>(
    url: string,
    config: RequestConfig
  ): Promise<ResponseData<T>> {
    const { method, headers, body, params } = config;
    let fullUrl = url;
    if (params && Object.keys(params).length > 0) {
      const queryString = new URLSearchParams(
        Object.entries(params).reduce<Record<string, string>>((acc, [k, v]) => {
          acc[k] = String(v);
          return acc;
        }, {})
      ).toString();
      fullUrl += (fullUrl.includes("?") ? "&" : "?") + queryString;
    }
    const context = { url: fullUrl, method, headers, body };

    // Run request middlewares
    // TODO: catch exceptions
    await this.runMiddlewares(this.requestMiddlewares, context);

    // Determine headers and body based on FormData or JSON
    let requestHeaders: Record<string, string> = { ...headers };
    let requestBody: BodyInit | undefined;
    if (context.body instanceof FormData) {
      requestBody = context.body;
      // Let browser set Content-Type including boundary
    } else {
      requestHeaders["Content-Type"] = "application/json";
      requestBody = context.body ? JSON.stringify(context.body) : undefined;
    }

    const requestOptions: RequestInit = {
      method,
      headers: requestHeaders,
      body: requestBody,
    };

    try {
      const response = await fetch(this.baseURL + context.url, requestOptions);
      console.log("response", context.url, response.ok);

      // if (!response.ok) {
      //   throw new Error(`Request failed with status ${response.status}`);
      // }

      // Run response middlewares
      await this.runMiddlewares(this.responseMiddlewares, response);

      const contentType = response.headers.get("content-type");
      if (contentType && contentType.includes("application/json")) {
        return response.json();
      } else {
        // TODO: handle other content types
        return response.text() as ResponseData<T>;
      }
    } catch (error) {
      throw new Error(`Request failed: ${error}`);
    }
  }

  get<T>(
    url: string,
    config?: Omit<RequestConfig, "method">
  ): Promise<ResponseData<T>> {
    console.log("GET", url);
    return this.request<T>(url, { headers: {}, ...config, method: "GET" });
  }

  post<T>(
    url: string,
    body?: unknown,
    config?: Omit<RequestConfig, "method">
  ): Promise<ResponseData<T>> {
    console.log("POST", url, body);
    return this.request<T>(url, {
      headers: {},
      ...config,
      method: "POST",
      body,
    });
  }

  put<T>(
    url: string,
    body: unknown,
    config?: Omit<RequestConfig, "method">
  ): Promise<ResponseData<T>> {
    return this.request<T>(url, {
      headers: {},
      ...config,
      method: "PUT",
      body,
    });
  }

  delete<T>(
    url: string,
    config?: Omit<RequestConfig, "method">
  ): Promise<ResponseData<T>> {
    return this.request<T>(url, { headers: {}, ...config, method: "DELETE" });
  }
}

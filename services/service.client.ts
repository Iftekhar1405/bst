// Disable eslint, jshint, and jslint for this file.
/* eslint-disable */
/* jshint ignore:start */
/*jslint-disable*/
import axios, { AxiosError, type AxiosInstance, type AxiosRequestConfig, type Method } from "axios";
import Cookies from "js-cookie";
/**
 * BaseURL is the base URL for calling the BST application's API.
 */
export type BaseURL = string
export const Local: BaseURL = "https://bst-lead.netlify.app/api/v1/"
// export const Local: BaseURL = "http://localhost:5413/api/v1/"
// export const Local: BaseURL = "https://api.bst-studio.lb.slrb.in/api/v1/"

export type Fetcher = AxiosInstance;


export interface ClientOptions {
    /**     
     * however you can override it with your own implementation here if you want to run custom
     * code on each API request made or response received.
     */
    fetcher?: Fetcher

    /** Default RequestInit to be used for the client */
    axiosConfig?: AxiosRequestConfig
}


// CallParameters is the type of the parameters to a method call, but require headers to be a Record type
type CallParameters = Omit<AxiosRequestConfig, "method" | "data" | "headers"> & {
    /** Headers to be sent with the request */
    headers?: AxiosRequestConfig['headers'];

    /** Query parameters to be sent with the request */
    query?: AxiosRequestConfig['params'];

    /** Body data to be sent with the request */
    data?: AxiosRequestConfig['data'];

    /** Extra config like responseType etc. */
    config?: Partial<AxiosRequestConfig>;

}



// makeRecord takes a record and strips any undefined values from it,
// and returns the same record with a narrower type.
// @ts-ignore - TS ignore because makeRecord is not always used
function makeRecord<K extends string | number | symbol, V>(record: Record<K, V | undefined>): Record<K, V> {
    for (const key in record) {
        if (record[key] === undefined) {
            delete record[key]
        }
    }
    return record as Record<K, V>
}

class BaseClient {
    readonly baseURL: string
    readonly fetcher: Fetcher
    readonly timeout: number
    readonly headers: Record<string, string>
    readonly axiosConfig: AxiosRequestConfig

    constructor(baseURL: BaseURL, options: ClientOptions) {
        this.baseURL = baseURL
        this.headers = {
            "Content-Type": "application/json",
        }
        this.timeout = 600_000

        // Add User-Agent header if the script is running in the server
        // because browsers do not allow setting User-Agent headers to requests
        if (typeof window === "undefined") {
            this.headers["User-Agent"] = "bst-v3-Generated-TS-Client (bst-v3/v1.43.11)";
        }

        this.axiosConfig = options.axiosConfig ?? {};

        // Setup what fetch function we'll be using in the base client
        if (options.fetcher !== undefined) {
            this.fetcher = options.fetcher
        } else {
            this.fetcher = axios.create({
                baseURL: baseURL,
                headers: this.headers,
                timeout: this.timeout
            })
        }
    }

    async getAuthData(): Promise<CallParameters | undefined> {
        const cookie = Cookies.get('bststudio')
        if (cookie) {
            const data = JSON.parse(cookie)
            return {
                headers: {
                    "Authorization": `Bearer ${data.accessToken}`
                }
            }
        }
        return undefined;
    }

    // callAPI is used by each generated API method to actually make the request
    public async callAPI<T = Response>(method: string, path: string, callParams?: CallParameters): Promise<T> {
        let { query, headers, data, config: userConfig = {}, ...rest } = callParams ?? {};

        const config: AxiosRequestConfig = {
            ...this.axiosConfig,
            ...userConfig,
            ...rest,
            method,
            url: path,
            data: data ?? undefined,
            params: query ?? undefined,
        };

        // Merge headers: default -> axios -> callParams -> auth
        config.headers = { ...this.headers, ...this.axiosConfig?.headers, ...userConfig.headers, ...headers };

        // Fetch auth data if there is any
        const authData = await this.getAuthData();

        if (authData) {
            if (authData.query) {
                config.params = { ...config.params, ...authData.query };
            }
            if (authData.headers) {
                config.headers = { ...config.headers, ...authData.headers };
            }
        }

        try {
            const response = await this.fetcher.request(config);
            return response.data;
        } catch (error) {
            if (error instanceof AxiosError) {
                const status = error.response?.status ?? 500;
                console.error("status", status, error.response?.data);
                if (status === 401) {
                    Cookies.remove('bststudio');
                    window.location.reload();
                }
                throw error?.response?.data || error;
            }
            throw error;
        }
    }

}

export class ServiceClient {
    private baseClient: BaseClient

    constructor(target: BaseURL, options: ClientOptions) {
        this.baseClient = new BaseClient(target, options ?? {})
    }

    public async vendors<T>(method: Method, options?: CallParameters, pathParams?: string,): Promise<T> {
        let path = '/vendors'
        if (pathParams) path += `/${pathParams}`
        return this.baseClient.callAPI<T>(method, path, options)
    }

    public async clients<T>(method: Method, options?: CallParameters, pathParams?: string,): Promise<T> {
        let path = '/clients'
        if (pathParams) path += `/${pathParams}`
        return this.baseClient.callAPI<T>(method, path, options)
    }

    public async accounts<T>(method: Method, options?: CallParameters, pathParams?: string,): Promise<T> {
        let path = '/accounts'
        if (pathParams) path += `/${pathParams}`
        return this.baseClient.callAPI<T>(method, path, options)
    }

    public async auth(method: "POST", options?: CallParameters, pathParams?: string,): Promise<Response> {
        let path = '/auth/login-web'
        if (pathParams) path += `/${pathParams}`
        return this.baseClient.callAPI(method, path, options)
    }

    public async items(method: Method, options?: CallParameters, pathParams?: string,): Promise<Response> {
        let path = '/items'
        if (pathParams) path += `/${pathParams}`
        return this.baseClient.callAPI(method, path, options)
    }

    public async projects<T>(method: Method, options?: CallParameters, pathParams?: string,): Promise<T> {
        let path = '/projects'
        if (pathParams) path += `/${pathParams}`
        return this.baseClient.callAPI<T>(method, path, options)
    }

    public async projectTask<T>(method: Method, options?: CallParameters, pathParams?: string,): Promise<T> {
        let path = '/project-task'
        if (pathParams) path += `/${pathParams}`
        return this.baseClient.callAPI<T>(method, path, options)
    }

    public async vendorItems(method: Method, options?: CallParameters, pathParams?: string,): Promise<Response> {
        let path = '/vendor-items'
        if (pathParams) path += `/${pathParams}`
        return this.baseClient.callAPI(method, path, options)
    }
    public async projectPhotos<T>(method: Method, options?: CallParameters, pathParams?: string,): Promise<T> {
        let path = '/project-photos'
        if (pathParams) path += `/${pathParams}`
        return this.baseClient.callAPI<T>(method, path, options)
    }
    public async projectTemplate<T>(method: Method, options?: CallParameters, pathParams?: string,): Promise<T> {
        let path = '/certificate'
        if (pathParams) path += `/${pathParams}`
        return this.baseClient.callAPI<T>(method, path, options)
    }

    public async projectTemplateTheme<T>(method: Method, options?: CallParameters, pathParams?: string,): Promise<T> {
        let path = '/certificate-theme'
        if (pathParams) path += `/${pathParams}`
        return this.baseClient.callAPI<T>(method, path, options)
    }

    public async certificatePreview<T>(method: Method, options?: CallParameters, pathParams?: string,): Promise<T> {
        let path = '/certificate-preview'
        if (pathParams) path += `/${pathParams}`
        return this.baseClient.callAPI<T>(method, path, options)
    }

    public async customFonts<T>(method: Method, options?: CallParameters, pathParams?: string,): Promise<T> {
        let path = '/custom-fonts'
        if (pathParams) path += `/${pathParams}`
        return this.baseClient.callAPI<T>(method, path, options)
    }

    public async printOrders<T>(method: Method, options?: CallParameters, pathParams?: string,): Promise<T> {
        let path = '/po'
        if (pathParams) path += `/${pathParams}`
        return this.baseClient.callAPI<T>(method, path, options)
    }

    public async complaint<T>(method: Method, options?: CallParameters, pathParams?: string,): Promise<T> {
        let path = '/complaints'
        if (pathParams) path += `/${pathParams}`
        return this.baseClient.callAPI<T>(method, path, options)
    }

    public async complaintOne<T>(method: Method, options?: CallParameters, pathParams?: string,): Promise<T> {
        let path = '/complaints/id'
        if (pathParams) path += `/${pathParams}`
        return this.baseClient.callAPI<T>(method, path, options)
    }

    public async mu(method: Method, options?: CallParameters, pathParams?: string,): Promise<Response> {
        let path = '/mu'
        if (pathParams) path += `/${pathParams}`
        return this.baseClient.callAPI(method, path, options)
    }

    public async printOrderTasks<T>(method: Method, options?: CallParameters, pathParams?: string,): Promise<T> {
        let path = "print-order-tasks"
        if (pathParams) path += `/${pathParams}`
        return this.baseClient.callAPI<T>(method, path, options)
    }

    public async wallet<T>(method: Method, options?: CallParameters, pathParams?: string,): Promise<T> {
        let path = "wallet"
        if (pathParams) path += `/${pathParams}`
        return this.baseClient.callAPI<T>(method, path, options)
    }

    public async billingDetails<T>(method: Method, options?: CallParameters, pathParams?: string,): Promise<T> {
        let path = "billing-details"
        if (pathParams) path += `/${pathParams}`
        return this.baseClient.callAPI<T>(method, path, options)
    }

    public async kyc<T>(method: Method, options?: CallParameters, pathParams?: string,): Promise<T> {
        let path = "kyc"
        if (pathParams) path += `/${pathParams}`
        return this.baseClient.callAPI<T>(method, path, options)
    }

    public async address<T>(method: Method, options?: CallParameters, pathParams?: string,): Promise<T> {
        let path = "address"
        if (pathParams) path += `/${pathParams}`
        return this.baseClient.callAPI<T>(method, path, options)
    }

    public async staffWallet<T>(method: Method, options?: CallParameters, pathParams?: string,): Promise<T> {
        let path = "staff-wallet"
        if (pathParams) path += `/${pathParams}`
        return this.baseClient.callAPI<T>(method, path, options)
    }

    public async leads<T>(method: Method, options?: CallParameters, pathParams?: string,): Promise<T> {
        let path = "leads"
        if (pathParams) path += `/${pathParams}`
        return this.baseClient.callAPI<T>(method, path, options)
    }

    public async facebook<T>(method: Method, options?: CallParameters, pathParams?: string,): Promise<T> {
        let path = "facebook"
        if (pathParams) path += `/${pathParams}`
        return this.baseClient.callAPI<T>(method, path, options)
    }

    public async whatsapp<T>(method: Method, options?: CallParameters, pathParams?: string,): Promise<T> {
        let path = "whatsapp"
        if (pathParams) path += `/${pathParams}`
        return this.baseClient.callAPI<T>(method, path, options)
    }
}


export const client = new ServiceClient(Local, {})

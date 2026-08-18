import type { QueryKey, UseMutationOptions, UseMutationResult, UseQueryOptions, UseQueryResult } from '@tanstack/react-query';
import type { Account, AdminUser, AdminUserUpdate, AuthSession, ErrorResponse, HealthStatus, LoginInput, MinecraftServer, PanelSettings, PanelSettingsUpdate, ServerBuildInput, ServerInput, SignUpInput } from './api.schemas';
import { customFetch } from '../custom-fetch';
import type { ErrorType, BodyType } from '../custom-fetch';
type AwaitedInput<T> = PromiseLike<T> | T;
type Awaited<O> = O extends AwaitedInput<infer T> ? T : never;
type SecondParameter<T extends (...args: never) => unknown> = Parameters<T>[1];
export declare const getHealthCheckUrl: () => string;
/**
 * Returns server health status
 * @summary Health check
 */
export declare const healthCheck: (options?: Parameters<typeof customFetch>[1]) => Promise<HealthStatus>;
export declare const getHealthCheckQueryKey: () => readonly ["/api/healthz"];
export declare const getHealthCheckQueryOptions: <TData = Awaited<ReturnType<typeof healthCheck>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof healthCheck>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof healthCheck>>, TError, TData> & {
    queryKey: QueryKey;
};
export type HealthCheckQueryResult = NonNullable<Awaited<ReturnType<typeof healthCheck>>>;
export type HealthCheckQueryError = ErrorType<unknown>;
/**
 * @summary Health check
 */
export declare function useHealthCheck<TData = Awaited<ReturnType<typeof healthCheck>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof healthCheck>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getGetAuthMeUrl: () => string;
/**
 * @summary Get the current session
 */
export declare const getAuthMe: (options?: Parameters<typeof customFetch>[1]) => Promise<AuthSession>;
export declare const getGetAuthMeQueryKey: () => readonly ["/api/auth/me"];
export declare const getGetAuthMeQueryOptions: <TData = Awaited<ReturnType<typeof getAuthMe>>, TError = ErrorType<ErrorResponse>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getAuthMe>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getAuthMe>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetAuthMeQueryResult = NonNullable<Awaited<ReturnType<typeof getAuthMe>>>;
export type GetAuthMeQueryError = ErrorType<ErrorResponse>;
/**
 * @summary Get the current session
 */
export declare function useGetAuthMe<TData = Awaited<ReturnType<typeof getAuthMe>>, TError = ErrorType<ErrorResponse>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getAuthMe>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getSignUpUrl: () => string;
/**
 * @summary Create a new account
 */
export declare const signUp: (signUpInput: SignUpInput, options?: Parameters<typeof customFetch>[1]) => Promise<AuthSession>;
export declare const getSignUpMutationOptions: <TError = ErrorType<ErrorResponse>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof signUp>>, TError, {
        data: BodyType<SignUpInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof signUp>>, TError, {
    data: BodyType<SignUpInput>;
}, TContext>;
export type SignUpMutationResult = NonNullable<Awaited<ReturnType<typeof signUp>>>;
export type SignUpMutationBody = BodyType<SignUpInput>;
export type SignUpMutationError = ErrorType<ErrorResponse>;
/**
* @summary Create a new account
*/
export declare const useSignUp: <TError = ErrorType<ErrorResponse>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof signUp>>, TError, {
        data: BodyType<SignUpInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof signUp>>, TError, {
    data: BodyType<SignUpInput>;
}, TContext>;
export declare const getLogInUrl: () => string;
/**
 * @summary Sign into an account
 */
export declare const logIn: (loginInput: LoginInput, options?: Parameters<typeof customFetch>[1]) => Promise<AuthSession>;
export declare const getLogInMutationOptions: <TError = ErrorType<ErrorResponse>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof logIn>>, TError, {
        data: BodyType<LoginInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof logIn>>, TError, {
    data: BodyType<LoginInput>;
}, TContext>;
export type LogInMutationResult = NonNullable<Awaited<ReturnType<typeof logIn>>>;
export type LogInMutationBody = BodyType<LoginInput>;
export type LogInMutationError = ErrorType<ErrorResponse>;
/**
* @summary Sign into an account
*/
export declare const useLogIn: <TError = ErrorType<ErrorResponse>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof logIn>>, TError, {
        data: BodyType<LoginInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof logIn>>, TError, {
    data: BodyType<LoginInput>;
}, TContext>;
export declare const getLogOutUrl: () => string;
/**
 * @summary End the current session
 */
export declare const logOut: (options?: Parameters<typeof customFetch>[1]) => Promise<void>;
export declare const getLogOutMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof logOut>>, TError, void, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof logOut>>, TError, void, TContext>;
export type LogOutMutationResult = NonNullable<Awaited<ReturnType<typeof logOut>>>;
export type LogOutMutationError = ErrorType<unknown>;
/**
* @summary End the current session
*/
export declare const useLogOut: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof logOut>>, TError, void, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof logOut>>, TError, void, TContext>;
export declare const getGetAccountUrl: () => string;
/**
 * @summary Get the current account and server
 */
export declare const getAccount: (options?: Parameters<typeof customFetch>[1]) => Promise<Account>;
export declare const getGetAccountQueryKey: () => readonly ["/api/account"];
export declare const getGetAccountQueryOptions: <TData = Awaited<ReturnType<typeof getAccount>>, TError = ErrorType<ErrorResponse>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getAccount>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getAccount>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetAccountQueryResult = NonNullable<Awaited<ReturnType<typeof getAccount>>>;
export type GetAccountQueryError = ErrorType<ErrorResponse>;
/**
 * @summary Get the current account and server
 */
export declare function useGetAccount<TData = Awaited<ReturnType<typeof getAccount>>, TError = ErrorType<ErrorResponse>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getAccount>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getGetMyServerUrl: () => string;
/**
 * @summary Get the current user's server
 */
export declare const getMyServer: (options?: Parameters<typeof customFetch>[1]) => Promise<MinecraftServer | void>;
export declare const getGetMyServerQueryKey: () => readonly ["/api/servers"];
export declare const getGetMyServerQueryOptions: <TData = Awaited<ReturnType<typeof getMyServer>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getMyServer>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getMyServer>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetMyServerQueryResult = NonNullable<Awaited<ReturnType<typeof getMyServer>>>;
export type GetMyServerQueryError = ErrorType<unknown>;
/**
 * @summary Get the current user's server
 */
export declare function useGetMyServer<TData = Awaited<ReturnType<typeof getMyServer>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getMyServer>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getCreateServerUrl: () => string;
/**
 * @summary Create the current user's one free server
 */
export declare const createServer: (serverInput: ServerInput, options?: Parameters<typeof customFetch>[1]) => Promise<MinecraftServer>;
export declare const getCreateServerMutationOptions: <TError = ErrorType<ErrorResponse>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createServer>>, TError, {
        data: BodyType<ServerInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof createServer>>, TError, {
    data: BodyType<ServerInput>;
}, TContext>;
export type CreateServerMutationResult = NonNullable<Awaited<ReturnType<typeof createServer>>>;
export type CreateServerMutationBody = BodyType<ServerInput>;
export type CreateServerMutationError = ErrorType<ErrorResponse>;
/**
* @summary Create the current user's one free server
*/
export declare const useCreateServer: <TError = ErrorType<ErrorResponse>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createServer>>, TError, {
        data: BodyType<ServerInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof createServer>>, TError, {
    data: BodyType<ServerInput>;
}, TContext>;
export declare const getGetServerUrl: (serverId: number) => string;
/**
 * @summary Get a server
 */
export declare const getServer: (serverId: number, options?: Parameters<typeof customFetch>[1]) => Promise<MinecraftServer>;
export declare const getGetServerQueryKey: (serverId: number) => readonly [`/api/servers/${number}`];
export declare const getGetServerQueryOptions: <TData = Awaited<ReturnType<typeof getServer>>, TError = ErrorType<ErrorResponse>>(serverId: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getServer>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getServer>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetServerQueryResult = NonNullable<Awaited<ReturnType<typeof getServer>>>;
export type GetServerQueryError = ErrorType<ErrorResponse>;
/**
 * @summary Get a server
 */
export declare function useGetServer<TData = Awaited<ReturnType<typeof getServer>>, TError = ErrorType<ErrorResponse>>(serverId: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getServer>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getDeleteServerUrl: (serverId: number) => string;
/**
 * @summary Permanently delete a server
 */
export declare const deleteServer: (serverId: number, options?: Parameters<typeof customFetch>[1]) => Promise<void>;
export declare const getDeleteServerMutationOptions: <TError = ErrorType<ErrorResponse>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteServer>>, TError, {
        serverId: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof deleteServer>>, TError, {
    serverId: number;
}, TContext>;
export type DeleteServerMutationResult = NonNullable<Awaited<ReturnType<typeof deleteServer>>>;
export type DeleteServerMutationError = ErrorType<ErrorResponse>;
/**
* @summary Permanently delete a server
*/
export declare const useDeleteServer: <TError = ErrorType<ErrorResponse>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteServer>>, TError, {
        serverId: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof deleteServer>>, TError, {
    serverId: number;
}, TContext>;
export declare const getSuspendServerUrl: (serverId: number) => string;
/**
 * @summary Suspend a server
 */
export declare const suspendServer: (serverId: number, options?: Parameters<typeof customFetch>[1]) => Promise<MinecraftServer>;
export declare const getSuspendServerMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof suspendServer>>, TError, {
        serverId: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof suspendServer>>, TError, {
    serverId: number;
}, TContext>;
export type SuspendServerMutationResult = NonNullable<Awaited<ReturnType<typeof suspendServer>>>;
export type SuspendServerMutationError = ErrorType<unknown>;
/**
* @summary Suspend a server
*/
export declare const useSuspendServer: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof suspendServer>>, TError, {
        serverId: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof suspendServer>>, TError, {
    serverId: number;
}, TContext>;
export declare const getUnsuspendServerUrl: (serverId: number) => string;
/**
 * @summary Unsuspend a server
 */
export declare const unsuspendServer: (serverId: number, options?: Parameters<typeof customFetch>[1]) => Promise<MinecraftServer>;
export declare const getUnsuspendServerMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof unsuspendServer>>, TError, {
        serverId: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof unsuspendServer>>, TError, {
    serverId: number;
}, TContext>;
export type UnsuspendServerMutationResult = NonNullable<Awaited<ReturnType<typeof unsuspendServer>>>;
export type UnsuspendServerMutationError = ErrorType<unknown>;
/**
* @summary Unsuspend a server
*/
export declare const useUnsuspendServer: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof unsuspendServer>>, TError, {
        serverId: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof unsuspendServer>>, TError, {
    serverId: number;
}, TContext>;
export declare const getUpdateServerBuildUrl: (serverId: number) => string;
/**
 * @summary Update server resources
 */
export declare const updateServerBuild: (serverId: number, serverBuildInput: ServerBuildInput, options?: Parameters<typeof customFetch>[1]) => Promise<MinecraftServer>;
export declare const getUpdateServerBuildMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateServerBuild>>, TError, {
        serverId: number;
        data: BodyType<ServerBuildInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof updateServerBuild>>, TError, {
    serverId: number;
    data: BodyType<ServerBuildInput>;
}, TContext>;
export type UpdateServerBuildMutationResult = NonNullable<Awaited<ReturnType<typeof updateServerBuild>>>;
export type UpdateServerBuildMutationBody = BodyType<ServerBuildInput>;
export type UpdateServerBuildMutationError = ErrorType<unknown>;
/**
* @summary Update server resources
*/
export declare const useUpdateServerBuild: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateServerBuild>>, TError, {
        serverId: number;
        data: BodyType<ServerBuildInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof updateServerBuild>>, TError, {
    serverId: number;
    data: BodyType<ServerBuildInput>;
}, TContext>;
export declare const getGetAdminUsersUrl: () => string;
/**
 * @summary List all local accounts
 */
export declare const getAdminUsers: (options?: Parameters<typeof customFetch>[1]) => Promise<AdminUser[]>;
export declare const getGetAdminUsersQueryKey: () => readonly ["/api/admin/users"];
export declare const getGetAdminUsersQueryOptions: <TData = Awaited<ReturnType<typeof getAdminUsers>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getAdminUsers>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getAdminUsers>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetAdminUsersQueryResult = NonNullable<Awaited<ReturnType<typeof getAdminUsers>>>;
export type GetAdminUsersQueryError = ErrorType<unknown>;
/**
 * @summary List all local accounts
 */
export declare function useGetAdminUsers<TData = Awaited<ReturnType<typeof getAdminUsers>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getAdminUsers>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getUpdateAdminUserUrl: (userId: number) => string;
/**
 * @summary Update a user's role or status
 */
export declare const updateAdminUser: (userId: number, adminUserUpdate: AdminUserUpdate, options?: Parameters<typeof customFetch>[1]) => Promise<AdminUser>;
export declare const getUpdateAdminUserMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateAdminUser>>, TError, {
        userId: number;
        data: BodyType<AdminUserUpdate>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof updateAdminUser>>, TError, {
    userId: number;
    data: BodyType<AdminUserUpdate>;
}, TContext>;
export type UpdateAdminUserMutationResult = NonNullable<Awaited<ReturnType<typeof updateAdminUser>>>;
export type UpdateAdminUserMutationBody = BodyType<AdminUserUpdate>;
export type UpdateAdminUserMutationError = ErrorType<unknown>;
/**
* @summary Update a user's role or status
*/
export declare const useUpdateAdminUser: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateAdminUser>>, TError, {
        userId: number;
        data: BodyType<AdminUserUpdate>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof updateAdminUser>>, TError, {
    userId: number;
    data: BodyType<AdminUserUpdate>;
}, TContext>;
export declare const getGetAdminSettingsUrl: () => string;
/**
 * @summary Get upstream panel settings
 */
export declare const getAdminSettings: (options?: Parameters<typeof customFetch>[1]) => Promise<PanelSettings>;
export declare const getGetAdminSettingsQueryKey: () => readonly ["/api/admin/settings"];
export declare const getGetAdminSettingsQueryOptions: <TData = Awaited<ReturnType<typeof getAdminSettings>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getAdminSettings>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getAdminSettings>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetAdminSettingsQueryResult = NonNullable<Awaited<ReturnType<typeof getAdminSettings>>>;
export type GetAdminSettingsQueryError = ErrorType<unknown>;
/**
 * @summary Get upstream panel settings
 */
export declare function useGetAdminSettings<TData = Awaited<ReturnType<typeof getAdminSettings>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getAdminSettings>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getUpdateAdminSettingsUrl: () => string;
/**
 * @summary Update upstream panel settings
 */
export declare const updateAdminSettings: (panelSettingsUpdate: PanelSettingsUpdate, options?: Parameters<typeof customFetch>[1]) => Promise<PanelSettings>;
export declare const getUpdateAdminSettingsMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateAdminSettings>>, TError, {
        data: BodyType<PanelSettingsUpdate>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof updateAdminSettings>>, TError, {
    data: BodyType<PanelSettingsUpdate>;
}, TContext>;
export type UpdateAdminSettingsMutationResult = NonNullable<Awaited<ReturnType<typeof updateAdminSettings>>>;
export type UpdateAdminSettingsMutationBody = BodyType<PanelSettingsUpdate>;
export type UpdateAdminSettingsMutationError = ErrorType<unknown>;
/**
* @summary Update upstream panel settings
*/
export declare const useUpdateAdminSettings: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateAdminSettings>>, TError, {
        data: BodyType<PanelSettingsUpdate>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof updateAdminSettings>>, TError, {
    data: BodyType<PanelSettingsUpdate>;
}, TContext>;
export {};
//# sourceMappingURL=api.d.ts.map
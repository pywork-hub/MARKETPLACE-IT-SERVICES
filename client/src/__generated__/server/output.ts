import { gql } from '@apollo/client';
import * as Apollo from '@apollo/client';
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = { [_ in K]?: never };
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
const defaultOptions = {} as const;
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
};

export type CurrentUser = {
  avatar: Scalars['String']['output'];
  first_name: Scalars['String']['output'];
  last_name: Scalars['String']['output'];
  username: Scalars['String']['output'];
};

export type JwtLoginInput = {
  email: Scalars['String']['input'];
  is_remember?: InputMaybe<Scalars['Boolean']['input']>;
  password: Scalars['String']['input'];
};

export type JwtRegisterInput = {
  code: Scalars['String']['input'];
  confirm_password: Scalars['String']['input'];
  email: Scalars['String']['input'];
  first_name: Scalars['String']['input'];
  is_remember?: InputMaybe<Scalars['Boolean']['input']>;
  last_name: Scalars['String']['input'];
  password: Scalars['String']['input'];
};

export type JwtResetInput = {
  confirm_new_password: Scalars['String']['input'];
  email: Scalars['String']['input'];
  new_password: Scalars['String']['input'];
};

export type MailerConfirmInput = {
  code: Scalars['String']['input'];
  email: Scalars['String']['input'];
};

export type MailerVerifyInput = {
  email: Scalars['String']['input'];
  is_exist?: InputMaybe<Scalars['Boolean']['input']>;
  is_unique?: InputMaybe<Scalars['Boolean']['input']>;
};

export type Mutation = {
  googleAuth: CurrentUser;
  jwtLogin: CurrentUser;
  jwtRegister: CurrentUser;
  jwtReset: Scalars['Boolean']['output'];
  logout: Scalars['Boolean']['output'];
  mailerConfirm: Scalars['Boolean']['output'];
  mailerVerify: Scalars['Boolean']['output'];
};


export type MutationGoogleAuthArgs = {
  code: Scalars['String']['input'];
};


export type MutationJwtLoginArgs = {
  input: JwtLoginInput;
};


export type MutationJwtRegisterArgs = {
  input: JwtRegisterInput;
};


export type MutationJwtResetArgs = {
  input: JwtResetInput;
};


export type MutationMailerConfirmArgs = {
  input: MailerConfirmInput;
};


export type MutationMailerVerifyArgs = {
  input: MailerVerifyInput;
};

export type Query = {
  currentUser: CurrentUser;
};

export type CurrentUserFragment = { first_name: string, last_name: string, username: string, avatar: string };

export type GoogleAuthMutationVariables = Exact<{
  code: Scalars['String']['input'];
}>;


export type GoogleAuthMutation = { googleAuth: { first_name: string, last_name: string, username: string, avatar: string } };

export type JwtLoginMutationVariables = Exact<{
  input: JwtLoginInput;
}>;


export type JwtLoginMutation = { jwtLogin: { first_name: string, last_name: string, username: string, avatar: string } };

export type JwtRegisterMutationVariables = Exact<{
  input: JwtRegisterInput;
}>;


export type JwtRegisterMutation = { jwtRegister: { first_name: string, last_name: string, username: string, avatar: string } };

export type JwtResetMutationVariables = Exact<{
  input: JwtResetInput;
}>;


export type JwtResetMutation = { jwtReset: boolean };

export type MailerConfirmMutationVariables = Exact<{
  input: MailerConfirmInput;
}>;


export type MailerConfirmMutation = { mailerConfirm: boolean };

export type MailerVerifyMutationVariables = Exact<{
  input: MailerVerifyInput;
}>;


export type MailerVerifyMutation = { mailerVerify: boolean };

export type LogoutMutationVariables = Exact<{ [key: string]: never; }>;


export type LogoutMutation = { logout: boolean };

export type CurrentUserQueryVariables = Exact<{ [key: string]: never; }>;


export type CurrentUserQuery = { currentUser: { first_name: string, last_name: string, username: string, avatar: string } };

export const CurrentUserFragmentDoc = gql`
    fragment CurrentUser on CurrentUser {
  first_name
  last_name
  username
  avatar
}
    `;
export const GoogleAuthDocument = gql`
    mutation GoogleAuth($code: String!) {
  googleAuth(code: $code) {
    ...CurrentUser
  }
}
    ${CurrentUserFragmentDoc}`;
export type GoogleAuthMutationFn = Apollo.MutationFunction<GoogleAuthMutation, GoogleAuthMutationVariables>;

/**
 * __useGoogleAuthMutation__
 *
 * To run a mutation, you first call `useGoogleAuthMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useGoogleAuthMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [googleAuthMutation, { data, loading, error }] = useGoogleAuthMutation({
 *   variables: {
 *      code: // value for 'code'
 *   },
 * });
 */
export function useGoogleAuthMutation(baseOptions?: Apollo.MutationHookOptions<GoogleAuthMutation, GoogleAuthMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<GoogleAuthMutation, GoogleAuthMutationVariables>(GoogleAuthDocument, options);
      }
export type GoogleAuthMutationHookResult = ReturnType<typeof useGoogleAuthMutation>;
export type GoogleAuthMutationResult = Apollo.MutationResult<GoogleAuthMutation>;
export type GoogleAuthMutationOptions = Apollo.BaseMutationOptions<GoogleAuthMutation, GoogleAuthMutationVariables>;
export const JwtLoginDocument = gql`
    mutation JwtLogin($input: JwtLoginInput!) {
  jwtLogin(input: $input) {
    ...CurrentUser
  }
}
    ${CurrentUserFragmentDoc}`;
export type JwtLoginMutationFn = Apollo.MutationFunction<JwtLoginMutation, JwtLoginMutationVariables>;

/**
 * __useJwtLoginMutation__
 *
 * To run a mutation, you first call `useJwtLoginMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useJwtLoginMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [jwtLoginMutation, { data, loading, error }] = useJwtLoginMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useJwtLoginMutation(baseOptions?: Apollo.MutationHookOptions<JwtLoginMutation, JwtLoginMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<JwtLoginMutation, JwtLoginMutationVariables>(JwtLoginDocument, options);
      }
export type JwtLoginMutationHookResult = ReturnType<typeof useJwtLoginMutation>;
export type JwtLoginMutationResult = Apollo.MutationResult<JwtLoginMutation>;
export type JwtLoginMutationOptions = Apollo.BaseMutationOptions<JwtLoginMutation, JwtLoginMutationVariables>;
export const JwtRegisterDocument = gql`
    mutation JwtRegister($input: JwtRegisterInput!) {
  jwtRegister(input: $input) {
    ...CurrentUser
  }
}
    ${CurrentUserFragmentDoc}`;
export type JwtRegisterMutationFn = Apollo.MutationFunction<JwtRegisterMutation, JwtRegisterMutationVariables>;

/**
 * __useJwtRegisterMutation__
 *
 * To run a mutation, you first call `useJwtRegisterMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useJwtRegisterMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [jwtRegisterMutation, { data, loading, error }] = useJwtRegisterMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useJwtRegisterMutation(baseOptions?: Apollo.MutationHookOptions<JwtRegisterMutation, JwtRegisterMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<JwtRegisterMutation, JwtRegisterMutationVariables>(JwtRegisterDocument, options);
      }
export type JwtRegisterMutationHookResult = ReturnType<typeof useJwtRegisterMutation>;
export type JwtRegisterMutationResult = Apollo.MutationResult<JwtRegisterMutation>;
export type JwtRegisterMutationOptions = Apollo.BaseMutationOptions<JwtRegisterMutation, JwtRegisterMutationVariables>;
export const JwtResetDocument = gql`
    mutation JwtReset($input: JwtResetInput!) {
  jwtReset(input: $input)
}
    `;
export type JwtResetMutationFn = Apollo.MutationFunction<JwtResetMutation, JwtResetMutationVariables>;

/**
 * __useJwtResetMutation__
 *
 * To run a mutation, you first call `useJwtResetMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useJwtResetMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [jwtResetMutation, { data, loading, error }] = useJwtResetMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useJwtResetMutation(baseOptions?: Apollo.MutationHookOptions<JwtResetMutation, JwtResetMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<JwtResetMutation, JwtResetMutationVariables>(JwtResetDocument, options);
      }
export type JwtResetMutationHookResult = ReturnType<typeof useJwtResetMutation>;
export type JwtResetMutationResult = Apollo.MutationResult<JwtResetMutation>;
export type JwtResetMutationOptions = Apollo.BaseMutationOptions<JwtResetMutation, JwtResetMutationVariables>;
export const MailerConfirmDocument = gql`
    mutation MailerConfirm($input: MailerConfirmInput!) {
  mailerConfirm(input: $input)
}
    `;
export type MailerConfirmMutationFn = Apollo.MutationFunction<MailerConfirmMutation, MailerConfirmMutationVariables>;

/**
 * __useMailerConfirmMutation__
 *
 * To run a mutation, you first call `useMailerConfirmMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useMailerConfirmMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [mailerConfirmMutation, { data, loading, error }] = useMailerConfirmMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useMailerConfirmMutation(baseOptions?: Apollo.MutationHookOptions<MailerConfirmMutation, MailerConfirmMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<MailerConfirmMutation, MailerConfirmMutationVariables>(MailerConfirmDocument, options);
      }
export type MailerConfirmMutationHookResult = ReturnType<typeof useMailerConfirmMutation>;
export type MailerConfirmMutationResult = Apollo.MutationResult<MailerConfirmMutation>;
export type MailerConfirmMutationOptions = Apollo.BaseMutationOptions<MailerConfirmMutation, MailerConfirmMutationVariables>;
export const MailerVerifyDocument = gql`
    mutation MailerVerify($input: MailerVerifyInput!) {
  mailerVerify(input: $input)
}
    `;
export type MailerVerifyMutationFn = Apollo.MutationFunction<MailerVerifyMutation, MailerVerifyMutationVariables>;

/**
 * __useMailerVerifyMutation__
 *
 * To run a mutation, you first call `useMailerVerifyMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useMailerVerifyMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [mailerVerifyMutation, { data, loading, error }] = useMailerVerifyMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useMailerVerifyMutation(baseOptions?: Apollo.MutationHookOptions<MailerVerifyMutation, MailerVerifyMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<MailerVerifyMutation, MailerVerifyMutationVariables>(MailerVerifyDocument, options);
      }
export type MailerVerifyMutationHookResult = ReturnType<typeof useMailerVerifyMutation>;
export type MailerVerifyMutationResult = Apollo.MutationResult<MailerVerifyMutation>;
export type MailerVerifyMutationOptions = Apollo.BaseMutationOptions<MailerVerifyMutation, MailerVerifyMutationVariables>;
export const LogoutDocument = gql`
    mutation Logout {
  logout
}
    `;
export type LogoutMutationFn = Apollo.MutationFunction<LogoutMutation, LogoutMutationVariables>;

/**
 * __useLogoutMutation__
 *
 * To run a mutation, you first call `useLogoutMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useLogoutMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [logoutMutation, { data, loading, error }] = useLogoutMutation({
 *   variables: {
 *   },
 * });
 */
export function useLogoutMutation(baseOptions?: Apollo.MutationHookOptions<LogoutMutation, LogoutMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<LogoutMutation, LogoutMutationVariables>(LogoutDocument, options);
      }
export type LogoutMutationHookResult = ReturnType<typeof useLogoutMutation>;
export type LogoutMutationResult = Apollo.MutationResult<LogoutMutation>;
export type LogoutMutationOptions = Apollo.BaseMutationOptions<LogoutMutation, LogoutMutationVariables>;
export const CurrentUserDocument = gql`
    query CurrentUser {
  currentUser {
    ...CurrentUser
  }
}
    ${CurrentUserFragmentDoc}`;

/**
 * __useCurrentUserQuery__
 *
 * To run a query within a React component, call `useCurrentUserQuery` and pass it any options that fit your needs.
 * When your component renders, `useCurrentUserQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useCurrentUserQuery({
 *   variables: {
 *   },
 * });
 */
export function useCurrentUserQuery(baseOptions?: Apollo.QueryHookOptions<CurrentUserQuery, CurrentUserQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<CurrentUserQuery, CurrentUserQueryVariables>(CurrentUserDocument, options);
      }
export function useCurrentUserLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<CurrentUserQuery, CurrentUserQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<CurrentUserQuery, CurrentUserQueryVariables>(CurrentUserDocument, options);
        }
// @ts-ignore
export function useCurrentUserSuspenseQuery(baseOptions?: Apollo.SuspenseQueryHookOptions<CurrentUserQuery, CurrentUserQueryVariables>): Apollo.UseSuspenseQueryResult<CurrentUserQuery, CurrentUserQueryVariables>;
export function useCurrentUserSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<CurrentUserQuery, CurrentUserQueryVariables>): Apollo.UseSuspenseQueryResult<CurrentUserQuery | undefined, CurrentUserQueryVariables>;
export function useCurrentUserSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<CurrentUserQuery, CurrentUserQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<CurrentUserQuery, CurrentUserQueryVariables>(CurrentUserDocument, options);
        }
export type CurrentUserQueryHookResult = ReturnType<typeof useCurrentUserQuery>;
export type CurrentUserLazyQueryHookResult = ReturnType<typeof useCurrentUserLazyQuery>;
export type CurrentUserSuspenseQueryHookResult = ReturnType<typeof useCurrentUserSuspenseQuery>;
export type CurrentUserQueryResult = Apollo.QueryResult<CurrentUserQuery, CurrentUserQueryVariables>;
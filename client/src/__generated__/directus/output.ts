import { gql } from '@apollo/client';
import * as Apollo from '@apollo/client';
export type Maybe<T> = T;
export type InputMaybe<T> = T;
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
  Date: { input: any; output: any; }
  GraphQLBigInt: { input: any; output: any; }
  GraphQLStringOrFloat: { input: any; output: any; }
  JSON: { input: any; output: any; }
};

export enum EventEnum {
  Create = 'create',
  Delete = 'delete',
  Update = 'update'
}

export type Query = {
  banner: Array<Banner>;
  banner_aggregated: Array<Banner_Aggregated>;
  banner_by_id: Maybe<Banner>;
  banner_by_version: Maybe<Version_Banner>;
  banner_item: Array<Banner_Item>;
  banner_item_aggregated: Array<Banner_Item_Aggregated>;
  banner_item_by_id: Maybe<Banner_Item>;
  banner_item_by_version: Maybe<Version_Banner_Item>;
  banner_items: Array<Banner_Items>;
  banner_items_aggregated: Array<Banner_Items_Aggregated>;
  banner_items_by_id: Maybe<Banner_Items>;
  banner_items_by_version: Maybe<Version_Banner_Items>;
  button: Array<Button>;
  button_aggregated: Array<Button_Aggregated>;
  button_by_id: Maybe<Button>;
  button_by_version: Maybe<Version_Button>;
  catalog: Array<Catalog>;
  catalog_aggregated: Array<Catalog_Aggregated>;
  catalog_by_id: Maybe<Catalog>;
  catalog_by_version: Maybe<Version_Catalog>;
  category: Array<Category>;
  category_aggregated: Array<Category_Aggregated>;
  category_by_id: Maybe<Category>;
  category_by_version: Maybe<Version_Category>;
  collection: Array<Collection>;
  collection_aggregated: Array<Collection_Aggregated>;
  collection_by_id: Maybe<Collection>;
  collection_by_version: Maybe<Version_Collection>;
  collection_items: Array<Collection_Items>;
  collection_items_aggregated: Array<Collection_Items_Aggregated>;
  collection_items_by_id: Maybe<Collection_Items>;
  collection_items_by_version: Maybe<Version_Collection_Items>;
  header: Maybe<Header>;
  header_by_version: Maybe<Version_Header>;
  page: Array<Page>;
  page_aggregated: Array<Page_Aggregated>;
  page_body: Array<Page_Body>;
  page_body_aggregated: Array<Page_Body_Aggregated>;
  page_body_by_id: Maybe<Page_Body>;
  page_body_by_version: Maybe<Version_Page_Body>;
  page_by_id: Maybe<Page>;
  page_by_version: Maybe<Version_Page>;
  post: Array<Post>;
  post_aggregated: Array<Post_Aggregated>;
  post_by_id: Maybe<Post>;
  post_by_version: Maybe<Version_Post>;
  product: Array<Product>;
  product_aggregated: Array<Product_Aggregated>;
  product_by_id: Maybe<Product>;
  product_by_version: Maybe<Version_Product>;
  product_category: Array<Product_Category>;
  product_category_aggregated: Array<Product_Category_Aggregated>;
  product_category_by_id: Maybe<Product_Category>;
  product_category_by_version: Maybe<Version_Product_Category>;
  product_files: Array<Product_Files>;
  product_files_aggregated: Array<Product_Files_Aggregated>;
  product_files_by_id: Maybe<Product_Files>;
  product_files_by_version: Maybe<Version_Product_Files>;
  review: Array<Review>;
  review_aggregated: Array<Review_Aggregated>;
  review_by_id: Maybe<Review>;
  review_by_version: Maybe<Version_Review>;
  seo: Array<Seo>;
  seo_aggregated: Array<Seo_Aggregated>;
  seo_by_id: Maybe<Seo>;
  seo_by_version: Maybe<Version_Seo>;
  settings: Maybe<Settings>;
  settings_by_version: Maybe<Version_Settings>;
};


export type QueryBannerArgs = {
  filter: InputMaybe<Banner_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryBanner_AggregatedArgs = {
  filter: InputMaybe<Banner_Filter>;
  groupBy: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryBanner_By_IdArgs = {
  id: Scalars['ID']['input'];
  version: InputMaybe<Scalars['String']['input']>;
};


export type QueryBanner_By_VersionArgs = {
  id: Scalars['ID']['input'];
  version: Scalars['String']['input'];
};


export type QueryBanner_ItemArgs = {
  filter: InputMaybe<Banner_Item_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryBanner_Item_AggregatedArgs = {
  filter: InputMaybe<Banner_Item_Filter>;
  groupBy: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryBanner_Item_By_IdArgs = {
  id: Scalars['ID']['input'];
  version: InputMaybe<Scalars['String']['input']>;
};


export type QueryBanner_Item_By_VersionArgs = {
  id: Scalars['ID']['input'];
  version: Scalars['String']['input'];
};


export type QueryBanner_ItemsArgs = {
  filter: InputMaybe<Banner_Items_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryBanner_Items_AggregatedArgs = {
  filter: InputMaybe<Banner_Items_Filter>;
  groupBy: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryBanner_Items_By_IdArgs = {
  id: Scalars['ID']['input'];
  version: InputMaybe<Scalars['String']['input']>;
};


export type QueryBanner_Items_By_VersionArgs = {
  id: Scalars['ID']['input'];
  version: Scalars['String']['input'];
};


export type QueryButtonArgs = {
  filter: InputMaybe<Button_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryButton_AggregatedArgs = {
  filter: InputMaybe<Button_Filter>;
  groupBy: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryButton_By_IdArgs = {
  id: Scalars['ID']['input'];
  version: InputMaybe<Scalars['String']['input']>;
};


export type QueryButton_By_VersionArgs = {
  id: Scalars['ID']['input'];
  version: Scalars['String']['input'];
};


export type QueryCatalogArgs = {
  filter: InputMaybe<Catalog_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryCatalog_AggregatedArgs = {
  filter: InputMaybe<Catalog_Filter>;
  groupBy: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryCatalog_By_IdArgs = {
  id: Scalars['ID']['input'];
  version: InputMaybe<Scalars['String']['input']>;
};


export type QueryCatalog_By_VersionArgs = {
  id: Scalars['ID']['input'];
  version: Scalars['String']['input'];
};


export type QueryCategoryArgs = {
  filter: InputMaybe<Category_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryCategory_AggregatedArgs = {
  filter: InputMaybe<Category_Filter>;
  groupBy: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryCategory_By_IdArgs = {
  id: Scalars['ID']['input'];
  version: InputMaybe<Scalars['String']['input']>;
};


export type QueryCategory_By_VersionArgs = {
  id: Scalars['ID']['input'];
  version: Scalars['String']['input'];
};


export type QueryCollectionArgs = {
  filter: InputMaybe<Collection_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryCollection_AggregatedArgs = {
  filter: InputMaybe<Collection_Filter>;
  groupBy: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryCollection_By_IdArgs = {
  id: Scalars['ID']['input'];
  version: InputMaybe<Scalars['String']['input']>;
};


export type QueryCollection_By_VersionArgs = {
  id: Scalars['ID']['input'];
  version: Scalars['String']['input'];
};


export type QueryCollection_ItemsArgs = {
  filter: InputMaybe<Collection_Items_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryCollection_Items_AggregatedArgs = {
  filter: InputMaybe<Collection_Items_Filter>;
  groupBy: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryCollection_Items_By_IdArgs = {
  id: Scalars['ID']['input'];
  version: InputMaybe<Scalars['String']['input']>;
};


export type QueryCollection_Items_By_VersionArgs = {
  id: Scalars['ID']['input'];
  version: Scalars['String']['input'];
};


export type QueryHeaderArgs = {
  version: InputMaybe<Scalars['String']['input']>;
};


export type QueryHeader_By_VersionArgs = {
  version: Scalars['String']['input'];
};


export type QueryPageArgs = {
  filter: InputMaybe<Page_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryPage_AggregatedArgs = {
  filter: InputMaybe<Page_Filter>;
  groupBy: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryPage_BodyArgs = {
  filter: InputMaybe<Page_Body_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryPage_Body_AggregatedArgs = {
  filter: InputMaybe<Page_Body_Filter>;
  groupBy: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryPage_Body_By_IdArgs = {
  id: Scalars['ID']['input'];
  version: InputMaybe<Scalars['String']['input']>;
};


export type QueryPage_Body_By_VersionArgs = {
  id: Scalars['ID']['input'];
  version: Scalars['String']['input'];
};


export type QueryPage_By_IdArgs = {
  id: Scalars['ID']['input'];
  version: InputMaybe<Scalars['String']['input']>;
};


export type QueryPage_By_VersionArgs = {
  id: Scalars['ID']['input'];
  version: Scalars['String']['input'];
};


export type QueryPostArgs = {
  filter: InputMaybe<Post_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryPost_AggregatedArgs = {
  filter: InputMaybe<Post_Filter>;
  groupBy: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryPost_By_IdArgs = {
  id: Scalars['ID']['input'];
  version: InputMaybe<Scalars['String']['input']>;
};


export type QueryPost_By_VersionArgs = {
  id: Scalars['ID']['input'];
  version: Scalars['String']['input'];
};


export type QueryProductArgs = {
  filter: InputMaybe<Product_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryProduct_AggregatedArgs = {
  filter: InputMaybe<Product_Filter>;
  groupBy: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryProduct_By_IdArgs = {
  id: Scalars['ID']['input'];
  version: InputMaybe<Scalars['String']['input']>;
};


export type QueryProduct_By_VersionArgs = {
  id: Scalars['ID']['input'];
  version: Scalars['String']['input'];
};


export type QueryProduct_CategoryArgs = {
  filter: InputMaybe<Product_Category_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryProduct_Category_AggregatedArgs = {
  filter: InputMaybe<Product_Category_Filter>;
  groupBy: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryProduct_Category_By_IdArgs = {
  id: Scalars['ID']['input'];
  version: InputMaybe<Scalars['String']['input']>;
};


export type QueryProduct_Category_By_VersionArgs = {
  id: Scalars['ID']['input'];
  version: Scalars['String']['input'];
};


export type QueryProduct_FilesArgs = {
  filter: InputMaybe<Product_Files_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryProduct_Files_AggregatedArgs = {
  filter: InputMaybe<Product_Files_Filter>;
  groupBy: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryProduct_Files_By_IdArgs = {
  id: Scalars['ID']['input'];
  version: InputMaybe<Scalars['String']['input']>;
};


export type QueryProduct_Files_By_VersionArgs = {
  id: Scalars['ID']['input'];
  version: Scalars['String']['input'];
};


export type QueryReviewArgs = {
  filter: InputMaybe<Review_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryReview_AggregatedArgs = {
  filter: InputMaybe<Review_Filter>;
  groupBy: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QueryReview_By_IdArgs = {
  id: Scalars['ID']['input'];
  version: InputMaybe<Scalars['String']['input']>;
};


export type QueryReview_By_VersionArgs = {
  id: Scalars['ID']['input'];
  version: Scalars['String']['input'];
};


export type QuerySeoArgs = {
  filter: InputMaybe<Seo_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QuerySeo_AggregatedArgs = {
  filter: InputMaybe<Seo_Filter>;
  groupBy: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type QuerySeo_By_IdArgs = {
  id: Scalars['ID']['input'];
  version: InputMaybe<Scalars['String']['input']>;
};


export type QuerySeo_By_VersionArgs = {
  id: Scalars['ID']['input'];
  version: Scalars['String']['input'];
};


export type QuerySettingsArgs = {
  version: InputMaybe<Scalars['String']['input']>;
};


export type QuerySettings_By_VersionArgs = {
  version: Scalars['String']['input'];
};

export type Subscription = {
  banner_item_mutated: Maybe<Banner_Item_Mutated>;
  banner_items_mutated: Maybe<Banner_Items_Mutated>;
  banner_mutated: Maybe<Banner_Mutated>;
  button_mutated: Maybe<Button_Mutated>;
  catalog_mutated: Maybe<Catalog_Mutated>;
  category_mutated: Maybe<Category_Mutated>;
  collection_items_mutated: Maybe<Collection_Items_Mutated>;
  collection_mutated: Maybe<Collection_Mutated>;
  directus_files_mutated: Maybe<Directus_Files_Mutated>;
  header_mutated: Maybe<Header_Mutated>;
  page_body_mutated: Maybe<Page_Body_Mutated>;
  page_mutated: Maybe<Page_Mutated>;
  post_mutated: Maybe<Post_Mutated>;
  product_category_mutated: Maybe<Product_Category_Mutated>;
  product_files_mutated: Maybe<Product_Files_Mutated>;
  product_mutated: Maybe<Product_Mutated>;
  review_mutated: Maybe<Review_Mutated>;
  seo_mutated: Maybe<Seo_Mutated>;
  settings_mutated: Maybe<Settings_Mutated>;
};


export type SubscriptionBanner_Item_MutatedArgs = {
  event: InputMaybe<EventEnum>;
};


export type SubscriptionBanner_Items_MutatedArgs = {
  event: InputMaybe<EventEnum>;
};


export type SubscriptionBanner_MutatedArgs = {
  event: InputMaybe<EventEnum>;
};


export type SubscriptionButton_MutatedArgs = {
  event: InputMaybe<EventEnum>;
};


export type SubscriptionCatalog_MutatedArgs = {
  event: InputMaybe<EventEnum>;
};


export type SubscriptionCategory_MutatedArgs = {
  event: InputMaybe<EventEnum>;
};


export type SubscriptionCollection_Items_MutatedArgs = {
  event: InputMaybe<EventEnum>;
};


export type SubscriptionCollection_MutatedArgs = {
  event: InputMaybe<EventEnum>;
};


export type SubscriptionDirectus_Files_MutatedArgs = {
  event: InputMaybe<EventEnum>;
};


export type SubscriptionHeader_MutatedArgs = {
  event: InputMaybe<EventEnum>;
};


export type SubscriptionPage_Body_MutatedArgs = {
  event: InputMaybe<EventEnum>;
};


export type SubscriptionPage_MutatedArgs = {
  event: InputMaybe<EventEnum>;
};


export type SubscriptionPost_MutatedArgs = {
  event: InputMaybe<EventEnum>;
};


export type SubscriptionProduct_Category_MutatedArgs = {
  event: InputMaybe<EventEnum>;
};


export type SubscriptionProduct_Files_MutatedArgs = {
  event: InputMaybe<EventEnum>;
};


export type SubscriptionProduct_MutatedArgs = {
  event: InputMaybe<EventEnum>;
};


export type SubscriptionReview_MutatedArgs = {
  event: InputMaybe<EventEnum>;
};


export type SubscriptionSeo_MutatedArgs = {
  event: InputMaybe<EventEnum>;
};


export type SubscriptionSettings_MutatedArgs = {
  event: InputMaybe<EventEnum>;
};

export type Banner = {
  created_at: Maybe<Scalars['Date']['output']>;
  created_at_func: Maybe<Datetime_Functions>;
  created_by: Maybe<Scalars['ID']['output']>;
  id: Scalars['ID']['output'];
  items: Maybe<Array<Maybe<Banner_Item>>>;
  items_func: Maybe<Count_Functions>;
  size: Maybe<Scalars['String']['output']>;
  sort: Maybe<Scalars['Int']['output']>;
  updated_at: Maybe<Scalars['Date']['output']>;
  updated_at_func: Maybe<Datetime_Functions>;
  updated_by: Maybe<Scalars['ID']['output']>;
};


export type BannerItemsArgs = {
  filter: InputMaybe<Banner_Item_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type Banner_Aggregated = {
  avg: Maybe<Banner_Aggregated_Fields>;
  avgDistinct: Maybe<Banner_Aggregated_Fields>;
  count: Maybe<Banner_Aggregated_Count>;
  countAll: Maybe<Scalars['Int']['output']>;
  countDistinct: Maybe<Banner_Aggregated_Count>;
  group: Maybe<Scalars['JSON']['output']>;
  max: Maybe<Banner_Aggregated_Fields>;
  min: Maybe<Banner_Aggregated_Fields>;
  sum: Maybe<Banner_Aggregated_Fields>;
  sumDistinct: Maybe<Banner_Aggregated_Fields>;
};

export type Banner_Aggregated_Count = {
  created_at: Maybe<Scalars['Int']['output']>;
  created_by: Maybe<Scalars['Int']['output']>;
  id: Maybe<Scalars['Int']['output']>;
  items: Maybe<Scalars['Int']['output']>;
  size: Maybe<Scalars['Int']['output']>;
  sort: Maybe<Scalars['Int']['output']>;
  updated_at: Maybe<Scalars['Int']['output']>;
  updated_by: Maybe<Scalars['Int']['output']>;
};

export type Banner_Aggregated_Fields = {
  id: Maybe<Scalars['Float']['output']>;
  sort: Maybe<Scalars['Float']['output']>;
};

export type Banner_Filter = {
  _and: InputMaybe<Array<InputMaybe<Banner_Filter>>>;
  _or: InputMaybe<Array<InputMaybe<Banner_Filter>>>;
  created_at: InputMaybe<Date_Filter_Operators>;
  created_at_func: InputMaybe<Datetime_Function_Filter_Operators>;
  created_by: InputMaybe<Id_Filter_Operators>;
  id: InputMaybe<Number_Filter_Operators>;
  items: InputMaybe<Banner_Item_Quantifier_Filter>;
  items_func: InputMaybe<Count_Function_Filter_Operators>;
  size: InputMaybe<String_Filter_Operators>;
  sort: InputMaybe<Number_Filter_Operators>;
  updated_at: InputMaybe<Date_Filter_Operators>;
  updated_at_func: InputMaybe<Datetime_Function_Filter_Operators>;
  updated_by: InputMaybe<Id_Filter_Operators>;
};

export type Banner_Item = {
  banner: Maybe<Banner>;
  button: Maybe<Button>;
  caption: Maybe<Scalars['String']['output']>;
  created_at: Maybe<Scalars['Date']['output']>;
  created_at_func: Maybe<Datetime_Functions>;
  created_by: Maybe<Scalars['ID']['output']>;
  description: Maybe<Scalars['String']['output']>;
  file: Maybe<Directus_Files>;
  heading: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  sort: Maybe<Scalars['Int']['output']>;
  updated_at: Maybe<Scalars['Date']['output']>;
  updated_at_func: Maybe<Datetime_Functions>;
  updated_by: Maybe<Scalars['ID']['output']>;
};


export type Banner_ItemBannerArgs = {
  filter: InputMaybe<Banner_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type Banner_ItemButtonArgs = {
  filter: InputMaybe<Button_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type Banner_ItemFileArgs = {
  filter: InputMaybe<Directus_Files_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type Banner_Item_Aggregated = {
  avg: Maybe<Banner_Item_Aggregated_Fields>;
  avgDistinct: Maybe<Banner_Item_Aggregated_Fields>;
  count: Maybe<Banner_Item_Aggregated_Count>;
  countAll: Maybe<Scalars['Int']['output']>;
  countDistinct: Maybe<Banner_Item_Aggregated_Count>;
  group: Maybe<Scalars['JSON']['output']>;
  max: Maybe<Banner_Item_Aggregated_Fields>;
  min: Maybe<Banner_Item_Aggregated_Fields>;
  sum: Maybe<Banner_Item_Aggregated_Fields>;
  sumDistinct: Maybe<Banner_Item_Aggregated_Fields>;
};

export type Banner_Item_Aggregated_Count = {
  banner: Maybe<Scalars['Int']['output']>;
  button: Maybe<Scalars['Int']['output']>;
  caption: Maybe<Scalars['Int']['output']>;
  created_at: Maybe<Scalars['Int']['output']>;
  created_by: Maybe<Scalars['Int']['output']>;
  description: Maybe<Scalars['Int']['output']>;
  file: Maybe<Scalars['Int']['output']>;
  heading: Maybe<Scalars['Int']['output']>;
  id: Maybe<Scalars['Int']['output']>;
  sort: Maybe<Scalars['Int']['output']>;
  updated_at: Maybe<Scalars['Int']['output']>;
  updated_by: Maybe<Scalars['Int']['output']>;
};

export type Banner_Item_Aggregated_Fields = {
  banner: Maybe<Scalars['Float']['output']>;
  button: Maybe<Scalars['Float']['output']>;
  id: Maybe<Scalars['Float']['output']>;
  sort: Maybe<Scalars['Float']['output']>;
};

export type Banner_Item_Filter = {
  _and: InputMaybe<Array<InputMaybe<Banner_Item_Filter>>>;
  _or: InputMaybe<Array<InputMaybe<Banner_Item_Filter>>>;
  banner: InputMaybe<Banner_Filter>;
  button: InputMaybe<Button_Filter>;
  caption: InputMaybe<String_Filter_Operators>;
  created_at: InputMaybe<Date_Filter_Operators>;
  created_at_func: InputMaybe<Datetime_Function_Filter_Operators>;
  created_by: InputMaybe<Id_Filter_Operators>;
  description: InputMaybe<String_Filter_Operators>;
  file: InputMaybe<Directus_Files_Filter>;
  heading: InputMaybe<String_Filter_Operators>;
  id: InputMaybe<Number_Filter_Operators>;
  sort: InputMaybe<Number_Filter_Operators>;
  updated_at: InputMaybe<Date_Filter_Operators>;
  updated_at_func: InputMaybe<Datetime_Function_Filter_Operators>;
  updated_by: InputMaybe<Id_Filter_Operators>;
};

export type Banner_Item_Mutated = {
  data: Maybe<Banner_Item>;
  event: Maybe<EventEnum>;
  key: Scalars['ID']['output'];
};

export type Banner_Item_Quantifier_Filter = {
  _and: InputMaybe<Array<InputMaybe<Banner_Item_Filter>>>;
  _none: InputMaybe<Banner_Item_Filter>;
  _or: InputMaybe<Array<InputMaybe<Banner_Item_Filter>>>;
  _some: InputMaybe<Banner_Item_Filter>;
  banner: InputMaybe<Banner_Filter>;
  button: InputMaybe<Button_Filter>;
  caption: InputMaybe<String_Filter_Operators>;
  created_at: InputMaybe<Date_Filter_Operators>;
  created_at_func: InputMaybe<Datetime_Function_Filter_Operators>;
  created_by: InputMaybe<Id_Filter_Operators>;
  description: InputMaybe<String_Filter_Operators>;
  file: InputMaybe<Directus_Files_Filter>;
  heading: InputMaybe<String_Filter_Operators>;
  id: InputMaybe<Number_Filter_Operators>;
  sort: InputMaybe<Number_Filter_Operators>;
  updated_at: InputMaybe<Date_Filter_Operators>;
  updated_at_func: InputMaybe<Datetime_Function_Filter_Operators>;
  updated_by: InputMaybe<Id_Filter_Operators>;
};

export type Banner_Items = {
  banner_id: Maybe<Banner>;
  collection: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  item: Maybe<Banner_Items_Item_Union>;
  sort: Maybe<Scalars['Int']['output']>;
};


export type Banner_ItemsBanner_IdArgs = {
  filter: InputMaybe<Banner_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type Banner_Items_Aggregated = {
  avg: Maybe<Banner_Items_Aggregated_Fields>;
  avgDistinct: Maybe<Banner_Items_Aggregated_Fields>;
  count: Maybe<Banner_Items_Aggregated_Count>;
  countAll: Maybe<Scalars['Int']['output']>;
  countDistinct: Maybe<Banner_Items_Aggregated_Count>;
  group: Maybe<Scalars['JSON']['output']>;
  max: Maybe<Banner_Items_Aggregated_Fields>;
  min: Maybe<Banner_Items_Aggregated_Fields>;
  sum: Maybe<Banner_Items_Aggregated_Fields>;
  sumDistinct: Maybe<Banner_Items_Aggregated_Fields>;
};

export type Banner_Items_Aggregated_Count = {
  banner_id: Maybe<Scalars['Int']['output']>;
  collection: Maybe<Scalars['Int']['output']>;
  id: Maybe<Scalars['Int']['output']>;
  item: Maybe<Scalars['Int']['output']>;
  sort: Maybe<Scalars['Int']['output']>;
};

export type Banner_Items_Aggregated_Fields = {
  banner_id: Maybe<Scalars['Float']['output']>;
  id: Maybe<Scalars['Float']['output']>;
  sort: Maybe<Scalars['Float']['output']>;
};

export type Banner_Items_Filter = {
  _and: InputMaybe<Array<InputMaybe<Banner_Items_Filter>>>;
  _or: InputMaybe<Array<InputMaybe<Banner_Items_Filter>>>;
  banner_id: InputMaybe<Banner_Filter>;
  collection: InputMaybe<String_Filter_Operators>;
  id: InputMaybe<Number_Filter_Operators>;
  item__banner_item: InputMaybe<Banner_Item_Filter>;
  sort: InputMaybe<Number_Filter_Operators>;
};

export type Banner_Items_Item_Union = Banner_Item;

export type Banner_Items_Mutated = {
  data: Maybe<Banner_Items>;
  event: Maybe<EventEnum>;
  key: Scalars['ID']['output'];
};

export type Banner_Mutated = {
  data: Maybe<Banner>;
  event: Maybe<EventEnum>;
  key: Scalars['ID']['output'];
};

export type Big_Int_Filter_Operators = {
  _between: InputMaybe<Array<InputMaybe<Scalars['GraphQLBigInt']['input']>>>;
  _eq: InputMaybe<Scalars['GraphQLBigInt']['input']>;
  _gt: InputMaybe<Scalars['GraphQLBigInt']['input']>;
  _gte: InputMaybe<Scalars['GraphQLBigInt']['input']>;
  _in: InputMaybe<Array<InputMaybe<Scalars['GraphQLBigInt']['input']>>>;
  _lt: InputMaybe<Scalars['GraphQLBigInt']['input']>;
  _lte: InputMaybe<Scalars['GraphQLBigInt']['input']>;
  _nbetween: InputMaybe<Array<InputMaybe<Scalars['GraphQLBigInt']['input']>>>;
  _neq: InputMaybe<Scalars['GraphQLBigInt']['input']>;
  _nin: InputMaybe<Array<InputMaybe<Scalars['GraphQLBigInt']['input']>>>;
  _nnull: InputMaybe<Scalars['Boolean']['input']>;
  _null: InputMaybe<Scalars['Boolean']['input']>;
};

export type Boolean_Filter_Operators = {
  _eq: InputMaybe<Scalars['Boolean']['input']>;
  _neq: InputMaybe<Scalars['Boolean']['input']>;
  _nnull: InputMaybe<Scalars['Boolean']['input']>;
  _null: InputMaybe<Scalars['Boolean']['input']>;
};

export type Button = {
  banner_items: Maybe<Array<Maybe<Banner_Item>>>;
  banner_items_func: Maybe<Count_Functions>;
  created_at: Maybe<Scalars['Date']['output']>;
  created_at_func: Maybe<Datetime_Functions>;
  created_by: Maybe<Scalars['ID']['output']>;
  id: Scalars['ID']['output'];
  label: Scalars['String']['output'];
  link: Scalars['String']['output'];
  sort: Maybe<Scalars['Int']['output']>;
  updated_at: Maybe<Scalars['Date']['output']>;
  updated_at_func: Maybe<Datetime_Functions>;
  updated_by: Maybe<Scalars['ID']['output']>;
};


export type ButtonBanner_ItemsArgs = {
  filter: InputMaybe<Banner_Item_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type Button_Aggregated = {
  avg: Maybe<Button_Aggregated_Fields>;
  avgDistinct: Maybe<Button_Aggregated_Fields>;
  count: Maybe<Button_Aggregated_Count>;
  countAll: Maybe<Scalars['Int']['output']>;
  countDistinct: Maybe<Button_Aggregated_Count>;
  group: Maybe<Scalars['JSON']['output']>;
  max: Maybe<Button_Aggregated_Fields>;
  min: Maybe<Button_Aggregated_Fields>;
  sum: Maybe<Button_Aggregated_Fields>;
  sumDistinct: Maybe<Button_Aggregated_Fields>;
};

export type Button_Aggregated_Count = {
  banner_items: Maybe<Scalars['Int']['output']>;
  created_at: Maybe<Scalars['Int']['output']>;
  created_by: Maybe<Scalars['Int']['output']>;
  id: Maybe<Scalars['Int']['output']>;
  label: Maybe<Scalars['Int']['output']>;
  link: Maybe<Scalars['Int']['output']>;
  sort: Maybe<Scalars['Int']['output']>;
  updated_at: Maybe<Scalars['Int']['output']>;
  updated_by: Maybe<Scalars['Int']['output']>;
};

export type Button_Aggregated_Fields = {
  id: Maybe<Scalars['Float']['output']>;
  sort: Maybe<Scalars['Float']['output']>;
};

export type Button_Filter = {
  _and: InputMaybe<Array<InputMaybe<Button_Filter>>>;
  _or: InputMaybe<Array<InputMaybe<Button_Filter>>>;
  banner_items: InputMaybe<Banner_Item_Quantifier_Filter>;
  banner_items_func: InputMaybe<Count_Function_Filter_Operators>;
  created_at: InputMaybe<Date_Filter_Operators>;
  created_at_func: InputMaybe<Datetime_Function_Filter_Operators>;
  created_by: InputMaybe<Id_Filter_Operators>;
  id: InputMaybe<Number_Filter_Operators>;
  label: InputMaybe<String_Filter_Operators>;
  link: InputMaybe<String_Filter_Operators>;
  sort: InputMaybe<Number_Filter_Operators>;
  updated_at: InputMaybe<Date_Filter_Operators>;
  updated_at_func: InputMaybe<Datetime_Function_Filter_Operators>;
  updated_by: InputMaybe<Id_Filter_Operators>;
};

export type Button_Mutated = {
  data: Maybe<Button>;
  event: Maybe<EventEnum>;
  key: Scalars['ID']['output'];
};

export type Catalog = {
  created_at: Maybe<Scalars['Date']['output']>;
  created_at_func: Maybe<Datetime_Functions>;
  created_by: Maybe<Scalars['ID']['output']>;
  filters: Maybe<Scalars['JSON']['output']>;
  filters_func: Maybe<Count_Functions>;
  id: Scalars['ID']['output'];
  per_page: Maybe<Scalars['Int']['output']>;
  sort: Maybe<Scalars['Int']['output']>;
  updated_at: Maybe<Scalars['Date']['output']>;
  updated_at_func: Maybe<Datetime_Functions>;
  updated_by: Maybe<Scalars['ID']['output']>;
};

export type Catalog_Aggregated = {
  avg: Maybe<Catalog_Aggregated_Fields>;
  avgDistinct: Maybe<Catalog_Aggregated_Fields>;
  count: Maybe<Catalog_Aggregated_Count>;
  countAll: Maybe<Scalars['Int']['output']>;
  countDistinct: Maybe<Catalog_Aggregated_Count>;
  group: Maybe<Scalars['JSON']['output']>;
  max: Maybe<Catalog_Aggregated_Fields>;
  min: Maybe<Catalog_Aggregated_Fields>;
  sum: Maybe<Catalog_Aggregated_Fields>;
  sumDistinct: Maybe<Catalog_Aggregated_Fields>;
};

export type Catalog_Aggregated_Count = {
  created_at: Maybe<Scalars['Int']['output']>;
  created_by: Maybe<Scalars['Int']['output']>;
  filters: Maybe<Scalars['Int']['output']>;
  id: Maybe<Scalars['Int']['output']>;
  per_page: Maybe<Scalars['Int']['output']>;
  sort: Maybe<Scalars['Int']['output']>;
  updated_at: Maybe<Scalars['Int']['output']>;
  updated_by: Maybe<Scalars['Int']['output']>;
};

export type Catalog_Aggregated_Fields = {
  id: Maybe<Scalars['Float']['output']>;
  per_page: Maybe<Scalars['Float']['output']>;
  sort: Maybe<Scalars['Float']['output']>;
};

export type Catalog_Filter = {
  _and: InputMaybe<Array<InputMaybe<Catalog_Filter>>>;
  _or: InputMaybe<Array<InputMaybe<Catalog_Filter>>>;
  created_at: InputMaybe<Date_Filter_Operators>;
  created_at_func: InputMaybe<Datetime_Function_Filter_Operators>;
  created_by: InputMaybe<Id_Filter_Operators>;
  filters: InputMaybe<String_Filter_Operators>;
  filters_func: InputMaybe<Count_Function_Filter_Operators>;
  id: InputMaybe<Number_Filter_Operators>;
  per_page: InputMaybe<Number_Filter_Operators>;
  sort: InputMaybe<Number_Filter_Operators>;
  updated_at: InputMaybe<Date_Filter_Operators>;
  updated_at_func: InputMaybe<Datetime_Function_Filter_Operators>;
  updated_by: InputMaybe<Id_Filter_Operators>;
};

export type Catalog_Mutated = {
  data: Maybe<Catalog>;
  event: Maybe<EventEnum>;
  key: Scalars['ID']['output'];
};

export type Category = {
  created_at: Maybe<Scalars['Date']['output']>;
  created_at_func: Maybe<Datetime_Functions>;
  created_by: Maybe<Scalars['ID']['output']>;
  full_heading: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  image: Maybe<Directus_Files>;
  products: Maybe<Array<Maybe<Product_Category>>>;
  products_func: Maybe<Count_Functions>;
  seo: Maybe<Seo>;
  short_heading: Scalars['String']['output'];
  slug: Scalars['String']['output'];
  sort: Maybe<Scalars['Int']['output']>;
  subheading: Scalars['String']['output'];
  updated_at: Maybe<Scalars['Date']['output']>;
  updated_at_func: Maybe<Datetime_Functions>;
  updated_by: Maybe<Scalars['ID']['output']>;
};


export type CategoryImageArgs = {
  filter: InputMaybe<Directus_Files_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type CategoryProductsArgs = {
  filter: InputMaybe<Product_Category_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type CategorySeoArgs = {
  filter: InputMaybe<Seo_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type Category_Aggregated = {
  avg: Maybe<Category_Aggregated_Fields>;
  avgDistinct: Maybe<Category_Aggregated_Fields>;
  count: Maybe<Category_Aggregated_Count>;
  countAll: Maybe<Scalars['Int']['output']>;
  countDistinct: Maybe<Category_Aggregated_Count>;
  group: Maybe<Scalars['JSON']['output']>;
  max: Maybe<Category_Aggregated_Fields>;
  min: Maybe<Category_Aggregated_Fields>;
  sum: Maybe<Category_Aggregated_Fields>;
  sumDistinct: Maybe<Category_Aggregated_Fields>;
};

export type Category_Aggregated_Count = {
  created_at: Maybe<Scalars['Int']['output']>;
  created_by: Maybe<Scalars['Int']['output']>;
  full_heading: Maybe<Scalars['Int']['output']>;
  id: Maybe<Scalars['Int']['output']>;
  image: Maybe<Scalars['Int']['output']>;
  products: Maybe<Scalars['Int']['output']>;
  seo: Maybe<Scalars['Int']['output']>;
  short_heading: Maybe<Scalars['Int']['output']>;
  slug: Maybe<Scalars['Int']['output']>;
  sort: Maybe<Scalars['Int']['output']>;
  subheading: Maybe<Scalars['Int']['output']>;
  updated_at: Maybe<Scalars['Int']['output']>;
  updated_by: Maybe<Scalars['Int']['output']>;
};

export type Category_Aggregated_Fields = {
  id: Maybe<Scalars['Float']['output']>;
  seo: Maybe<Scalars['Float']['output']>;
  sort: Maybe<Scalars['Float']['output']>;
};

export type Category_Filter = {
  _and: InputMaybe<Array<InputMaybe<Category_Filter>>>;
  _or: InputMaybe<Array<InputMaybe<Category_Filter>>>;
  created_at: InputMaybe<Date_Filter_Operators>;
  created_at_func: InputMaybe<Datetime_Function_Filter_Operators>;
  created_by: InputMaybe<Id_Filter_Operators>;
  full_heading: InputMaybe<String_Filter_Operators>;
  id: InputMaybe<Number_Filter_Operators>;
  image: InputMaybe<Directus_Files_Filter>;
  products: InputMaybe<Product_Category_Quantifier_Filter>;
  products_func: InputMaybe<Count_Function_Filter_Operators>;
  seo: InputMaybe<Seo_Filter>;
  short_heading: InputMaybe<String_Filter_Operators>;
  slug: InputMaybe<String_Filter_Operators>;
  sort: InputMaybe<Number_Filter_Operators>;
  subheading: InputMaybe<String_Filter_Operators>;
  updated_at: InputMaybe<Date_Filter_Operators>;
  updated_at_func: InputMaybe<Datetime_Function_Filter_Operators>;
  updated_by: InputMaybe<Id_Filter_Operators>;
};

export type Category_Mutated = {
  data: Maybe<Category>;
  event: Maybe<EventEnum>;
  key: Scalars['ID']['output'];
};

export type Category_Quantifier_Filter = {
  _and: InputMaybe<Array<InputMaybe<Category_Filter>>>;
  _none: InputMaybe<Category_Filter>;
  _or: InputMaybe<Array<InputMaybe<Category_Filter>>>;
  _some: InputMaybe<Category_Filter>;
  created_at: InputMaybe<Date_Filter_Operators>;
  created_at_func: InputMaybe<Datetime_Function_Filter_Operators>;
  created_by: InputMaybe<Id_Filter_Operators>;
  full_heading: InputMaybe<String_Filter_Operators>;
  id: InputMaybe<Number_Filter_Operators>;
  image: InputMaybe<Directus_Files_Filter>;
  products: InputMaybe<Product_Category_Quantifier_Filter>;
  products_func: InputMaybe<Count_Function_Filter_Operators>;
  seo: InputMaybe<Seo_Filter>;
  short_heading: InputMaybe<String_Filter_Operators>;
  slug: InputMaybe<String_Filter_Operators>;
  sort: InputMaybe<Number_Filter_Operators>;
  subheading: InputMaybe<String_Filter_Operators>;
  updated_at: InputMaybe<Date_Filter_Operators>;
  updated_at_func: InputMaybe<Datetime_Function_Filter_Operators>;
  updated_by: InputMaybe<Id_Filter_Operators>;
};

export type Collection = {
  created_at: Maybe<Scalars['Date']['output']>;
  created_at_func: Maybe<Datetime_Functions>;
  created_by: Maybe<Scalars['ID']['output']>;
  excerpt: Maybe<Scalars['String']['output']>;
  heading: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  is_slider: Maybe<Scalars['Boolean']['output']>;
  items: Maybe<Array<Maybe<Collection_Items>>>;
  items_func: Maybe<Count_Functions>;
  size: Maybe<Scalars['String']['output']>;
  sort: Maybe<Scalars['Int']['output']>;
  updated_at: Maybe<Scalars['Date']['output']>;
  updated_at_func: Maybe<Datetime_Functions>;
  updated_by: Maybe<Scalars['ID']['output']>;
};


export type CollectionItemsArgs = {
  filter: InputMaybe<Collection_Items_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type Collection_Aggregated = {
  avg: Maybe<Collection_Aggregated_Fields>;
  avgDistinct: Maybe<Collection_Aggregated_Fields>;
  count: Maybe<Collection_Aggregated_Count>;
  countAll: Maybe<Scalars['Int']['output']>;
  countDistinct: Maybe<Collection_Aggregated_Count>;
  group: Maybe<Scalars['JSON']['output']>;
  max: Maybe<Collection_Aggregated_Fields>;
  min: Maybe<Collection_Aggregated_Fields>;
  sum: Maybe<Collection_Aggregated_Fields>;
  sumDistinct: Maybe<Collection_Aggregated_Fields>;
};

export type Collection_Aggregated_Count = {
  created_at: Maybe<Scalars['Int']['output']>;
  created_by: Maybe<Scalars['Int']['output']>;
  excerpt: Maybe<Scalars['Int']['output']>;
  heading: Maybe<Scalars['Int']['output']>;
  id: Maybe<Scalars['Int']['output']>;
  is_slider: Maybe<Scalars['Int']['output']>;
  items: Maybe<Scalars['Int']['output']>;
  size: Maybe<Scalars['Int']['output']>;
  sort: Maybe<Scalars['Int']['output']>;
  updated_at: Maybe<Scalars['Int']['output']>;
  updated_by: Maybe<Scalars['Int']['output']>;
};

export type Collection_Aggregated_Fields = {
  id: Maybe<Scalars['Float']['output']>;
  sort: Maybe<Scalars['Float']['output']>;
};

export type Collection_Filter = {
  _and: InputMaybe<Array<InputMaybe<Collection_Filter>>>;
  _or: InputMaybe<Array<InputMaybe<Collection_Filter>>>;
  created_at: InputMaybe<Date_Filter_Operators>;
  created_at_func: InputMaybe<Datetime_Function_Filter_Operators>;
  created_by: InputMaybe<Id_Filter_Operators>;
  excerpt: InputMaybe<String_Filter_Operators>;
  heading: InputMaybe<String_Filter_Operators>;
  id: InputMaybe<Number_Filter_Operators>;
  is_slider: InputMaybe<Boolean_Filter_Operators>;
  items: InputMaybe<Collection_Items_Quantifier_Filter>;
  items_func: InputMaybe<Count_Function_Filter_Operators>;
  size: InputMaybe<String_Filter_Operators>;
  sort: InputMaybe<Number_Filter_Operators>;
  updated_at: InputMaybe<Date_Filter_Operators>;
  updated_at_func: InputMaybe<Datetime_Function_Filter_Operators>;
  updated_by: InputMaybe<Id_Filter_Operators>;
};

export type Collection_Items = {
  collection_id: Maybe<Collection>;
  id: Scalars['ID']['output'];
  item: Maybe<Collection_Items_Item_Union>;
  sort: Maybe<Scalars['Int']['output']>;
  type: Maybe<Scalars['String']['output']>;
};


export type Collection_ItemsCollection_IdArgs = {
  filter: InputMaybe<Collection_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type Collection_Items_Aggregated = {
  avg: Maybe<Collection_Items_Aggregated_Fields>;
  avgDistinct: Maybe<Collection_Items_Aggregated_Fields>;
  count: Maybe<Collection_Items_Aggregated_Count>;
  countAll: Maybe<Scalars['Int']['output']>;
  countDistinct: Maybe<Collection_Items_Aggregated_Count>;
  group: Maybe<Scalars['JSON']['output']>;
  max: Maybe<Collection_Items_Aggregated_Fields>;
  min: Maybe<Collection_Items_Aggregated_Fields>;
  sum: Maybe<Collection_Items_Aggregated_Fields>;
  sumDistinct: Maybe<Collection_Items_Aggregated_Fields>;
};

export type Collection_Items_Aggregated_Count = {
  collection_id: Maybe<Scalars['Int']['output']>;
  id: Maybe<Scalars['Int']['output']>;
  item: Maybe<Scalars['Int']['output']>;
  sort: Maybe<Scalars['Int']['output']>;
  type: Maybe<Scalars['Int']['output']>;
};

export type Collection_Items_Aggregated_Fields = {
  collection_id: Maybe<Scalars['Float']['output']>;
  id: Maybe<Scalars['Float']['output']>;
  sort: Maybe<Scalars['Float']['output']>;
};

export type Collection_Items_Filter = {
  _and: InputMaybe<Array<InputMaybe<Collection_Items_Filter>>>;
  _or: InputMaybe<Array<InputMaybe<Collection_Items_Filter>>>;
  collection_id: InputMaybe<Collection_Filter>;
  id: InputMaybe<Number_Filter_Operators>;
  item__category: InputMaybe<Category_Filter>;
  item__post: InputMaybe<Post_Filter>;
  item__product: InputMaybe<Product_Filter>;
  sort: InputMaybe<Number_Filter_Operators>;
  type: InputMaybe<String_Filter_Operators>;
};

export type Collection_Items_Item_Union = Category | Post | Product;

export type Collection_Items_Mutated = {
  data: Maybe<Collection_Items>;
  event: Maybe<EventEnum>;
  key: Scalars['ID']['output'];
};

export type Collection_Items_Quantifier_Filter = {
  _and: InputMaybe<Array<InputMaybe<Collection_Items_Filter>>>;
  _none: InputMaybe<Collection_Items_Filter>;
  _or: InputMaybe<Array<InputMaybe<Collection_Items_Filter>>>;
  _some: InputMaybe<Collection_Items_Filter>;
  collection_id: InputMaybe<Collection_Filter>;
  id: InputMaybe<Number_Filter_Operators>;
  item__category: InputMaybe<Category_Filter>;
  item__post: InputMaybe<Post_Filter>;
  item__product: InputMaybe<Product_Filter>;
  sort: InputMaybe<Number_Filter_Operators>;
  type: InputMaybe<String_Filter_Operators>;
};

export type Collection_Mutated = {
  data: Maybe<Collection>;
  event: Maybe<EventEnum>;
  key: Scalars['ID']['output'];
};

export type Count_Function_Filter_Operators = {
  count: InputMaybe<Number_Filter_Operators>;
};

export type Count_Functions = {
  count: Maybe<Scalars['Int']['output']>;
};

export type Date_Filter_Operators = {
  _between: InputMaybe<Array<InputMaybe<Scalars['GraphQLStringOrFloat']['input']>>>;
  _eq: InputMaybe<Scalars['String']['input']>;
  _gt: InputMaybe<Scalars['String']['input']>;
  _gte: InputMaybe<Scalars['String']['input']>;
  _in: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  _lt: InputMaybe<Scalars['String']['input']>;
  _lte: InputMaybe<Scalars['String']['input']>;
  _nbetween: InputMaybe<Array<InputMaybe<Scalars['GraphQLStringOrFloat']['input']>>>;
  _neq: InputMaybe<Scalars['String']['input']>;
  _nin: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  _nnull: InputMaybe<Scalars['Boolean']['input']>;
  _null: InputMaybe<Scalars['Boolean']['input']>;
};

export type Datetime_Function_Filter_Operators = {
  day: InputMaybe<Number_Filter_Operators>;
  hour: InputMaybe<Number_Filter_Operators>;
  minute: InputMaybe<Number_Filter_Operators>;
  month: InputMaybe<Number_Filter_Operators>;
  second: InputMaybe<Number_Filter_Operators>;
  week: InputMaybe<Number_Filter_Operators>;
  weekday: InputMaybe<Number_Filter_Operators>;
  year: InputMaybe<Number_Filter_Operators>;
};

export type Datetime_Functions = {
  day: Maybe<Scalars['Int']['output']>;
  hour: Maybe<Scalars['Int']['output']>;
  minute: Maybe<Scalars['Int']['output']>;
  month: Maybe<Scalars['Int']['output']>;
  second: Maybe<Scalars['Int']['output']>;
  week: Maybe<Scalars['Int']['output']>;
  weekday: Maybe<Scalars['Int']['output']>;
  year: Maybe<Scalars['Int']['output']>;
};

export type Directus_Files = {
  charset: Maybe<Scalars['String']['output']>;
  created_on: Maybe<Scalars['Date']['output']>;
  created_on_func: Maybe<Datetime_Functions>;
  description: Maybe<Scalars['String']['output']>;
  duration: Maybe<Scalars['Int']['output']>;
  embed: Maybe<Scalars['String']['output']>;
  filename_disk: Maybe<Scalars['String']['output']>;
  filename_download: Scalars['String']['output'];
  filesize: Maybe<Scalars['GraphQLBigInt']['output']>;
  focal_point_x: Maybe<Scalars['Int']['output']>;
  focal_point_y: Maybe<Scalars['Int']['output']>;
  folder: Maybe<Scalars['ID']['output']>;
  height: Maybe<Scalars['Int']['output']>;
  id: Scalars['ID']['output'];
  location: Maybe<Scalars['String']['output']>;
  metadata: Maybe<Scalars['JSON']['output']>;
  metadata_func: Maybe<Count_Functions>;
  modified_by: Maybe<Scalars['ID']['output']>;
  modified_on: Maybe<Scalars['Date']['output']>;
  modified_on_func: Maybe<Datetime_Functions>;
  storage: Scalars['String']['output'];
  tags: Maybe<Scalars['JSON']['output']>;
  tags_func: Maybe<Count_Functions>;
  title: Maybe<Scalars['String']['output']>;
  tus_data: Maybe<Scalars['JSON']['output']>;
  tus_data_func: Maybe<Count_Functions>;
  tus_id: Maybe<Scalars['String']['output']>;
  type: Maybe<Scalars['String']['output']>;
  uploaded_by: Maybe<Scalars['ID']['output']>;
  uploaded_on: Maybe<Scalars['Date']['output']>;
  uploaded_on_func: Maybe<Datetime_Functions>;
  width: Maybe<Scalars['Int']['output']>;
};

export type Directus_Files_Filter = {
  _and: InputMaybe<Array<InputMaybe<Directus_Files_Filter>>>;
  _or: InputMaybe<Array<InputMaybe<Directus_Files_Filter>>>;
  charset: InputMaybe<String_Filter_Operators>;
  created_on: InputMaybe<Date_Filter_Operators>;
  created_on_func: InputMaybe<Datetime_Function_Filter_Operators>;
  description: InputMaybe<String_Filter_Operators>;
  duration: InputMaybe<Number_Filter_Operators>;
  embed: InputMaybe<String_Filter_Operators>;
  filename_disk: InputMaybe<String_Filter_Operators>;
  filename_download: InputMaybe<String_Filter_Operators>;
  filesize: InputMaybe<Big_Int_Filter_Operators>;
  focal_point_x: InputMaybe<Number_Filter_Operators>;
  focal_point_y: InputMaybe<Number_Filter_Operators>;
  folder: InputMaybe<Id_Filter_Operators>;
  height: InputMaybe<Number_Filter_Operators>;
  id: InputMaybe<Id_Filter_Operators>;
  location: InputMaybe<String_Filter_Operators>;
  metadata: InputMaybe<String_Filter_Operators>;
  metadata_func: InputMaybe<Count_Function_Filter_Operators>;
  modified_by: InputMaybe<Id_Filter_Operators>;
  modified_on: InputMaybe<Date_Filter_Operators>;
  modified_on_func: InputMaybe<Datetime_Function_Filter_Operators>;
  storage: InputMaybe<String_Filter_Operators>;
  tags: InputMaybe<String_Filter_Operators>;
  tags_func: InputMaybe<Count_Function_Filter_Operators>;
  title: InputMaybe<String_Filter_Operators>;
  tus_data: InputMaybe<String_Filter_Operators>;
  tus_data_func: InputMaybe<Count_Function_Filter_Operators>;
  tus_id: InputMaybe<String_Filter_Operators>;
  type: InputMaybe<String_Filter_Operators>;
  uploaded_by: InputMaybe<Id_Filter_Operators>;
  uploaded_on: InputMaybe<Date_Filter_Operators>;
  uploaded_on_func: InputMaybe<Datetime_Function_Filter_Operators>;
  width: InputMaybe<Number_Filter_Operators>;
};

export type Directus_Files_Mutated = {
  data: Maybe<Directus_Files>;
  event: Maybe<EventEnum>;
  key: Scalars['ID']['output'];
};

export type Header = {
  created_at: Maybe<Scalars['Date']['output']>;
  created_at_func: Maybe<Datetime_Functions>;
  created_by: Maybe<Scalars['ID']['output']>;
  id: Scalars['ID']['output'];
  marquee: Maybe<Scalars['JSON']['output']>;
  marquee_func: Maybe<Count_Functions>;
  menu: Maybe<Scalars['JSON']['output']>;
  menu_func: Maybe<Count_Functions>;
  updated__at: Maybe<Scalars['Date']['output']>;
  updated__at_func: Maybe<Datetime_Functions>;
  updated_by: Maybe<Scalars['ID']['output']>;
};

export type Header_Mutated = {
  data: Maybe<Header>;
  event: Maybe<EventEnum>;
  key: Scalars['ID']['output'];
};

export type Id_Filter_Operators = {
  _contains: InputMaybe<Scalars['ID']['input']>;
  _empty: InputMaybe<Scalars['Boolean']['input']>;
  _ends_with: InputMaybe<Scalars['ID']['input']>;
  _eq: InputMaybe<Scalars['ID']['input']>;
  _icontains: InputMaybe<Scalars['ID']['input']>;
  _iends_with: InputMaybe<Scalars['ID']['input']>;
  _in: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  _istarts_with: InputMaybe<Scalars['ID']['input']>;
  _ncontains: InputMaybe<Scalars['ID']['input']>;
  _nempty: InputMaybe<Scalars['Boolean']['input']>;
  _nends_with: InputMaybe<Scalars['ID']['input']>;
  _neq: InputMaybe<Scalars['ID']['input']>;
  _niends_with: InputMaybe<Scalars['ID']['input']>;
  _nin: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  _nistarts_with: InputMaybe<Scalars['ID']['input']>;
  _nnull: InputMaybe<Scalars['Boolean']['input']>;
  _nstarts_with: InputMaybe<Scalars['ID']['input']>;
  _null: InputMaybe<Scalars['Boolean']['input']>;
  _starts_with: InputMaybe<Scalars['ID']['input']>;
};

export type Number_Filter_Operators = {
  _between: InputMaybe<Array<InputMaybe<Scalars['GraphQLStringOrFloat']['input']>>>;
  _eq: InputMaybe<Scalars['GraphQLStringOrFloat']['input']>;
  _gt: InputMaybe<Scalars['GraphQLStringOrFloat']['input']>;
  _gte: InputMaybe<Scalars['GraphQLStringOrFloat']['input']>;
  _in: InputMaybe<Array<InputMaybe<Scalars['GraphQLStringOrFloat']['input']>>>;
  _lt: InputMaybe<Scalars['GraphQLStringOrFloat']['input']>;
  _lte: InputMaybe<Scalars['GraphQLStringOrFloat']['input']>;
  _nbetween: InputMaybe<Array<InputMaybe<Scalars['GraphQLStringOrFloat']['input']>>>;
  _neq: InputMaybe<Scalars['GraphQLStringOrFloat']['input']>;
  _nin: InputMaybe<Array<InputMaybe<Scalars['GraphQLStringOrFloat']['input']>>>;
  _nnull: InputMaybe<Scalars['Boolean']['input']>;
  _null: InputMaybe<Scalars['Boolean']['input']>;
};

export type Page = {
  body: Maybe<Array<Maybe<Page_Body>>>;
  body_func: Maybe<Count_Functions>;
  created_at: Maybe<Scalars['Date']['output']>;
  created_at_func: Maybe<Datetime_Functions>;
  created_by: Maybe<Scalars['ID']['output']>;
  id: Scalars['ID']['output'];
  seo: Maybe<Seo>;
  slug: Scalars['String']['output'];
  sort: Maybe<Scalars['Int']['output']>;
  updated_at: Maybe<Scalars['Date']['output']>;
  updated_at_func: Maybe<Datetime_Functions>;
  updated_by: Maybe<Scalars['ID']['output']>;
};


export type PageBodyArgs = {
  filter: InputMaybe<Page_Body_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type PageSeoArgs = {
  filter: InputMaybe<Seo_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type Page_Aggregated = {
  avg: Maybe<Page_Aggregated_Fields>;
  avgDistinct: Maybe<Page_Aggregated_Fields>;
  count: Maybe<Page_Aggregated_Count>;
  countAll: Maybe<Scalars['Int']['output']>;
  countDistinct: Maybe<Page_Aggregated_Count>;
  group: Maybe<Scalars['JSON']['output']>;
  max: Maybe<Page_Aggregated_Fields>;
  min: Maybe<Page_Aggregated_Fields>;
  sum: Maybe<Page_Aggregated_Fields>;
  sumDistinct: Maybe<Page_Aggregated_Fields>;
};

export type Page_Aggregated_Count = {
  body: Maybe<Scalars['Int']['output']>;
  created_at: Maybe<Scalars['Int']['output']>;
  created_by: Maybe<Scalars['Int']['output']>;
  id: Maybe<Scalars['Int']['output']>;
  seo: Maybe<Scalars['Int']['output']>;
  slug: Maybe<Scalars['Int']['output']>;
  sort: Maybe<Scalars['Int']['output']>;
  updated_at: Maybe<Scalars['Int']['output']>;
  updated_by: Maybe<Scalars['Int']['output']>;
};

export type Page_Aggregated_Fields = {
  id: Maybe<Scalars['Float']['output']>;
  seo: Maybe<Scalars['Float']['output']>;
  sort: Maybe<Scalars['Float']['output']>;
};

export type Page_Body = {
  id: Scalars['ID']['output'];
  item: Maybe<Page_Body_Item_Union>;
  page_id: Maybe<Page>;
  sort: Maybe<Scalars['Int']['output']>;
  type: Maybe<Scalars['String']['output']>;
};


export type Page_BodyPage_IdArgs = {
  filter: InputMaybe<Page_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type Page_Body_Aggregated = {
  avg: Maybe<Page_Body_Aggregated_Fields>;
  avgDistinct: Maybe<Page_Body_Aggregated_Fields>;
  count: Maybe<Page_Body_Aggregated_Count>;
  countAll: Maybe<Scalars['Int']['output']>;
  countDistinct: Maybe<Page_Body_Aggregated_Count>;
  group: Maybe<Scalars['JSON']['output']>;
  max: Maybe<Page_Body_Aggregated_Fields>;
  min: Maybe<Page_Body_Aggregated_Fields>;
  sum: Maybe<Page_Body_Aggregated_Fields>;
  sumDistinct: Maybe<Page_Body_Aggregated_Fields>;
};

export type Page_Body_Aggregated_Count = {
  id: Maybe<Scalars['Int']['output']>;
  item: Maybe<Scalars['Int']['output']>;
  page_id: Maybe<Scalars['Int']['output']>;
  sort: Maybe<Scalars['Int']['output']>;
  type: Maybe<Scalars['Int']['output']>;
};

export type Page_Body_Aggregated_Fields = {
  id: Maybe<Scalars['Float']['output']>;
  page_id: Maybe<Scalars['Float']['output']>;
  sort: Maybe<Scalars['Float']['output']>;
};

export type Page_Body_Filter = {
  _and: InputMaybe<Array<InputMaybe<Page_Body_Filter>>>;
  _or: InputMaybe<Array<InputMaybe<Page_Body_Filter>>>;
  id: InputMaybe<Number_Filter_Operators>;
  item__banner: InputMaybe<Banner_Filter>;
  item__catalog: InputMaybe<Catalog_Filter>;
  item__collection: InputMaybe<Collection_Filter>;
  page_id: InputMaybe<Page_Filter>;
  sort: InputMaybe<Number_Filter_Operators>;
  type: InputMaybe<String_Filter_Operators>;
};

export type Page_Body_Item_Union = Banner | Catalog | Collection;

export type Page_Body_Mutated = {
  data: Maybe<Page_Body>;
  event: Maybe<EventEnum>;
  key: Scalars['ID']['output'];
};

export type Page_Body_Quantifier_Filter = {
  _and: InputMaybe<Array<InputMaybe<Page_Body_Filter>>>;
  _none: InputMaybe<Page_Body_Filter>;
  _or: InputMaybe<Array<InputMaybe<Page_Body_Filter>>>;
  _some: InputMaybe<Page_Body_Filter>;
  id: InputMaybe<Number_Filter_Operators>;
  item__banner: InputMaybe<Banner_Filter>;
  item__catalog: InputMaybe<Catalog_Filter>;
  item__collection: InputMaybe<Collection_Filter>;
  page_id: InputMaybe<Page_Filter>;
  sort: InputMaybe<Number_Filter_Operators>;
  type: InputMaybe<String_Filter_Operators>;
};

export type Page_Filter = {
  _and: InputMaybe<Array<InputMaybe<Page_Filter>>>;
  _or: InputMaybe<Array<InputMaybe<Page_Filter>>>;
  body: InputMaybe<Page_Body_Quantifier_Filter>;
  body_func: InputMaybe<Count_Function_Filter_Operators>;
  created_at: InputMaybe<Date_Filter_Operators>;
  created_at_func: InputMaybe<Datetime_Function_Filter_Operators>;
  created_by: InputMaybe<Id_Filter_Operators>;
  id: InputMaybe<Number_Filter_Operators>;
  seo: InputMaybe<Seo_Filter>;
  slug: InputMaybe<String_Filter_Operators>;
  sort: InputMaybe<Number_Filter_Operators>;
  updated_at: InputMaybe<Date_Filter_Operators>;
  updated_at_func: InputMaybe<Datetime_Function_Filter_Operators>;
  updated_by: InputMaybe<Id_Filter_Operators>;
};

export type Page_Mutated = {
  data: Maybe<Page>;
  event: Maybe<EventEnum>;
  key: Scalars['ID']['output'];
};

export type Page_Quantifier_Filter = {
  _and: InputMaybe<Array<InputMaybe<Page_Filter>>>;
  _none: InputMaybe<Page_Filter>;
  _or: InputMaybe<Array<InputMaybe<Page_Filter>>>;
  _some: InputMaybe<Page_Filter>;
  body: InputMaybe<Page_Body_Quantifier_Filter>;
  body_func: InputMaybe<Count_Function_Filter_Operators>;
  created_at: InputMaybe<Date_Filter_Operators>;
  created_at_func: InputMaybe<Datetime_Function_Filter_Operators>;
  created_by: InputMaybe<Id_Filter_Operators>;
  id: InputMaybe<Number_Filter_Operators>;
  seo: InputMaybe<Seo_Filter>;
  slug: InputMaybe<String_Filter_Operators>;
  sort: InputMaybe<Number_Filter_Operators>;
  updated_at: InputMaybe<Date_Filter_Operators>;
  updated_at_func: InputMaybe<Datetime_Function_Filter_Operators>;
  updated_by: InputMaybe<Id_Filter_Operators>;
};

export type Post = {
  created_at: Maybe<Scalars['Date']['output']>;
  created_at_func: Maybe<Datetime_Functions>;
  created_by: Maybe<Scalars['ID']['output']>;
  id: Scalars['ID']['output'];
  sort: Maybe<Scalars['Int']['output']>;
  status: Maybe<Scalars['String']['output']>;
  updated_at: Maybe<Scalars['Date']['output']>;
  updated_at_func: Maybe<Datetime_Functions>;
  updated_by: Maybe<Scalars['ID']['output']>;
};

export type Post_Aggregated = {
  avg: Maybe<Post_Aggregated_Fields>;
  avgDistinct: Maybe<Post_Aggregated_Fields>;
  count: Maybe<Post_Aggregated_Count>;
  countAll: Maybe<Scalars['Int']['output']>;
  countDistinct: Maybe<Post_Aggregated_Count>;
  group: Maybe<Scalars['JSON']['output']>;
  max: Maybe<Post_Aggregated_Fields>;
  min: Maybe<Post_Aggregated_Fields>;
  sum: Maybe<Post_Aggregated_Fields>;
  sumDistinct: Maybe<Post_Aggregated_Fields>;
};

export type Post_Aggregated_Count = {
  created_at: Maybe<Scalars['Int']['output']>;
  created_by: Maybe<Scalars['Int']['output']>;
  id: Maybe<Scalars['Int']['output']>;
  sort: Maybe<Scalars['Int']['output']>;
  status: Maybe<Scalars['Int']['output']>;
  updated_at: Maybe<Scalars['Int']['output']>;
  updated_by: Maybe<Scalars['Int']['output']>;
};

export type Post_Aggregated_Fields = {
  id: Maybe<Scalars['Float']['output']>;
  sort: Maybe<Scalars['Float']['output']>;
};

export type Post_Filter = {
  _and: InputMaybe<Array<InputMaybe<Post_Filter>>>;
  _or: InputMaybe<Array<InputMaybe<Post_Filter>>>;
  created_at: InputMaybe<Date_Filter_Operators>;
  created_at_func: InputMaybe<Datetime_Function_Filter_Operators>;
  created_by: InputMaybe<Id_Filter_Operators>;
  id: InputMaybe<Number_Filter_Operators>;
  sort: InputMaybe<Number_Filter_Operators>;
  status: InputMaybe<String_Filter_Operators>;
  updated_at: InputMaybe<Date_Filter_Operators>;
  updated_at_func: InputMaybe<Datetime_Function_Filter_Operators>;
  updated_by: InputMaybe<Id_Filter_Operators>;
};

export type Post_Mutated = {
  data: Maybe<Post>;
  event: Maybe<EventEnum>;
  key: Scalars['ID']['output'];
};

export type Product = {
  average_rating: Maybe<Scalars['Float']['output']>;
  categories: Maybe<Array<Maybe<Product_Category>>>;
  categories_func: Maybe<Count_Functions>;
  compare_price: Maybe<Scalars['Int']['output']>;
  created_at: Maybe<Scalars['Date']['output']>;
  created_at_func: Maybe<Datetime_Functions>;
  created_by: Maybe<Scalars['ID']['output']>;
  description: Maybe<Scalars['String']['output']>;
  files: Maybe<Array<Maybe<Product_Files>>>;
  files_func: Maybe<Count_Functions>;
  heading: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  price: Scalars['Int']['output'];
  reviews: Maybe<Array<Maybe<Review>>>;
  reviews_func: Maybe<Count_Functions>;
  seo: Maybe<Seo>;
  short_heading: Scalars['String']['output'];
  sku: Scalars['String']['output'];
  slug: Scalars['String']['output'];
  sort: Maybe<Scalars['Int']['output']>;
  stock: Scalars['Int']['output'];
  updated_at: Maybe<Scalars['Date']['output']>;
  updated_at_func: Maybe<Datetime_Functions>;
  updated_by: Maybe<Scalars['ID']['output']>;
};


export type ProductCategoriesArgs = {
  filter: InputMaybe<Product_Category_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type ProductFilesArgs = {
  filter: InputMaybe<Product_Files_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type ProductReviewsArgs = {
  filter: InputMaybe<Review_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type ProductSeoArgs = {
  filter: InputMaybe<Seo_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type Product_Aggregated = {
  avg: Maybe<Product_Aggregated_Fields>;
  avgDistinct: Maybe<Product_Aggregated_Fields>;
  count: Maybe<Product_Aggregated_Count>;
  countAll: Maybe<Scalars['Int']['output']>;
  countDistinct: Maybe<Product_Aggregated_Count>;
  group: Maybe<Scalars['JSON']['output']>;
  max: Maybe<Product_Aggregated_Fields>;
  min: Maybe<Product_Aggregated_Fields>;
  sum: Maybe<Product_Aggregated_Fields>;
  sumDistinct: Maybe<Product_Aggregated_Fields>;
};

export type Product_Aggregated_Count = {
  average_rating: Maybe<Scalars['Int']['output']>;
  categories: Maybe<Scalars['Int']['output']>;
  compare_price: Maybe<Scalars['Int']['output']>;
  created_at: Maybe<Scalars['Int']['output']>;
  created_by: Maybe<Scalars['Int']['output']>;
  description: Maybe<Scalars['Int']['output']>;
  files: Maybe<Scalars['Int']['output']>;
  heading: Maybe<Scalars['Int']['output']>;
  id: Maybe<Scalars['Int']['output']>;
  price: Maybe<Scalars['Int']['output']>;
  reviews: Maybe<Scalars['Int']['output']>;
  seo: Maybe<Scalars['Int']['output']>;
  short_heading: Maybe<Scalars['Int']['output']>;
  sku: Maybe<Scalars['Int']['output']>;
  slug: Maybe<Scalars['Int']['output']>;
  sort: Maybe<Scalars['Int']['output']>;
  stock: Maybe<Scalars['Int']['output']>;
  updated_at: Maybe<Scalars['Int']['output']>;
  updated_by: Maybe<Scalars['Int']['output']>;
};

export type Product_Aggregated_Fields = {
  average_rating: Maybe<Scalars['Float']['output']>;
  compare_price: Maybe<Scalars['Float']['output']>;
  id: Maybe<Scalars['Float']['output']>;
  price: Maybe<Scalars['Float']['output']>;
  seo: Maybe<Scalars['Float']['output']>;
  sort: Maybe<Scalars['Float']['output']>;
  stock: Maybe<Scalars['Float']['output']>;
};

export type Product_Category = {
  category_id: Maybe<Category>;
  id: Scalars['ID']['output'];
  product_id: Maybe<Product>;
};


export type Product_CategoryCategory_IdArgs = {
  filter: InputMaybe<Category_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type Product_CategoryProduct_IdArgs = {
  filter: InputMaybe<Product_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type Product_Category_Aggregated = {
  avg: Maybe<Product_Category_Aggregated_Fields>;
  avgDistinct: Maybe<Product_Category_Aggregated_Fields>;
  count: Maybe<Product_Category_Aggregated_Count>;
  countAll: Maybe<Scalars['Int']['output']>;
  countDistinct: Maybe<Product_Category_Aggregated_Count>;
  group: Maybe<Scalars['JSON']['output']>;
  max: Maybe<Product_Category_Aggregated_Fields>;
  min: Maybe<Product_Category_Aggregated_Fields>;
  sum: Maybe<Product_Category_Aggregated_Fields>;
  sumDistinct: Maybe<Product_Category_Aggregated_Fields>;
};

export type Product_Category_Aggregated_Count = {
  category_id: Maybe<Scalars['Int']['output']>;
  id: Maybe<Scalars['Int']['output']>;
  product_id: Maybe<Scalars['Int']['output']>;
};

export type Product_Category_Aggregated_Fields = {
  category_id: Maybe<Scalars['Float']['output']>;
  id: Maybe<Scalars['Float']['output']>;
  product_id: Maybe<Scalars['Float']['output']>;
};

export type Product_Category_Filter = {
  _and: InputMaybe<Array<InputMaybe<Product_Category_Filter>>>;
  _or: InputMaybe<Array<InputMaybe<Product_Category_Filter>>>;
  category_id: InputMaybe<Category_Filter>;
  id: InputMaybe<Number_Filter_Operators>;
  product_id: InputMaybe<Product_Filter>;
};

export type Product_Category_Mutated = {
  data: Maybe<Product_Category>;
  event: Maybe<EventEnum>;
  key: Scalars['ID']['output'];
};

export type Product_Category_Quantifier_Filter = {
  _and: InputMaybe<Array<InputMaybe<Product_Category_Filter>>>;
  _none: InputMaybe<Product_Category_Filter>;
  _or: InputMaybe<Array<InputMaybe<Product_Category_Filter>>>;
  _some: InputMaybe<Product_Category_Filter>;
  category_id: InputMaybe<Category_Filter>;
  id: InputMaybe<Number_Filter_Operators>;
  product_id: InputMaybe<Product_Filter>;
};

export type Product_Files = {
  directus_files_id: Maybe<Directus_Files>;
  id: Scalars['ID']['output'];
  product_id: Maybe<Product>;
  sort: Maybe<Scalars['Int']['output']>;
};


export type Product_FilesDirectus_Files_IdArgs = {
  filter: InputMaybe<Directus_Files_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type Product_FilesProduct_IdArgs = {
  filter: InputMaybe<Product_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type Product_Files_Aggregated = {
  avg: Maybe<Product_Files_Aggregated_Fields>;
  avgDistinct: Maybe<Product_Files_Aggregated_Fields>;
  count: Maybe<Product_Files_Aggregated_Count>;
  countAll: Maybe<Scalars['Int']['output']>;
  countDistinct: Maybe<Product_Files_Aggregated_Count>;
  group: Maybe<Scalars['JSON']['output']>;
  max: Maybe<Product_Files_Aggregated_Fields>;
  min: Maybe<Product_Files_Aggregated_Fields>;
  sum: Maybe<Product_Files_Aggregated_Fields>;
  sumDistinct: Maybe<Product_Files_Aggregated_Fields>;
};

export type Product_Files_Aggregated_Count = {
  directus_files_id: Maybe<Scalars['Int']['output']>;
  id: Maybe<Scalars['Int']['output']>;
  product_id: Maybe<Scalars['Int']['output']>;
  sort: Maybe<Scalars['Int']['output']>;
};

export type Product_Files_Aggregated_Fields = {
  id: Maybe<Scalars['Float']['output']>;
  product_id: Maybe<Scalars['Float']['output']>;
  sort: Maybe<Scalars['Float']['output']>;
};

export type Product_Files_Filter = {
  _and: InputMaybe<Array<InputMaybe<Product_Files_Filter>>>;
  _or: InputMaybe<Array<InputMaybe<Product_Files_Filter>>>;
  directus_files_id: InputMaybe<Directus_Files_Filter>;
  id: InputMaybe<Number_Filter_Operators>;
  product_id: InputMaybe<Product_Filter>;
  sort: InputMaybe<Number_Filter_Operators>;
};

export type Product_Files_Mutated = {
  data: Maybe<Product_Files>;
  event: Maybe<EventEnum>;
  key: Scalars['ID']['output'];
};

export type Product_Files_Quantifier_Filter = {
  _and: InputMaybe<Array<InputMaybe<Product_Files_Filter>>>;
  _none: InputMaybe<Product_Files_Filter>;
  _or: InputMaybe<Array<InputMaybe<Product_Files_Filter>>>;
  _some: InputMaybe<Product_Files_Filter>;
  directus_files_id: InputMaybe<Directus_Files_Filter>;
  id: InputMaybe<Number_Filter_Operators>;
  product_id: InputMaybe<Product_Filter>;
  sort: InputMaybe<Number_Filter_Operators>;
};

export type Product_Filter = {
  _and: InputMaybe<Array<InputMaybe<Product_Filter>>>;
  _or: InputMaybe<Array<InputMaybe<Product_Filter>>>;
  average_rating: InputMaybe<Number_Filter_Operators>;
  categories: InputMaybe<Product_Category_Quantifier_Filter>;
  categories_func: InputMaybe<Count_Function_Filter_Operators>;
  compare_price: InputMaybe<Number_Filter_Operators>;
  created_at: InputMaybe<Date_Filter_Operators>;
  created_at_func: InputMaybe<Datetime_Function_Filter_Operators>;
  created_by: InputMaybe<Id_Filter_Operators>;
  description: InputMaybe<String_Filter_Operators>;
  files: InputMaybe<Product_Files_Quantifier_Filter>;
  files_func: InputMaybe<Count_Function_Filter_Operators>;
  heading: InputMaybe<String_Filter_Operators>;
  id: InputMaybe<Number_Filter_Operators>;
  price: InputMaybe<Number_Filter_Operators>;
  reviews: InputMaybe<Review_Quantifier_Filter>;
  reviews_func: InputMaybe<Count_Function_Filter_Operators>;
  seo: InputMaybe<Seo_Filter>;
  short_heading: InputMaybe<String_Filter_Operators>;
  sku: InputMaybe<String_Filter_Operators>;
  slug: InputMaybe<String_Filter_Operators>;
  sort: InputMaybe<Number_Filter_Operators>;
  stock: InputMaybe<Number_Filter_Operators>;
  updated_at: InputMaybe<Date_Filter_Operators>;
  updated_at_func: InputMaybe<Datetime_Function_Filter_Operators>;
  updated_by: InputMaybe<Id_Filter_Operators>;
};

export type Product_Mutated = {
  data: Maybe<Product>;
  event: Maybe<EventEnum>;
  key: Scalars['ID']['output'];
};

export type Product_Quantifier_Filter = {
  _and: InputMaybe<Array<InputMaybe<Product_Filter>>>;
  _none: InputMaybe<Product_Filter>;
  _or: InputMaybe<Array<InputMaybe<Product_Filter>>>;
  _some: InputMaybe<Product_Filter>;
  average_rating: InputMaybe<Number_Filter_Operators>;
  categories: InputMaybe<Product_Category_Quantifier_Filter>;
  categories_func: InputMaybe<Count_Function_Filter_Operators>;
  compare_price: InputMaybe<Number_Filter_Operators>;
  created_at: InputMaybe<Date_Filter_Operators>;
  created_at_func: InputMaybe<Datetime_Function_Filter_Operators>;
  created_by: InputMaybe<Id_Filter_Operators>;
  description: InputMaybe<String_Filter_Operators>;
  files: InputMaybe<Product_Files_Quantifier_Filter>;
  files_func: InputMaybe<Count_Function_Filter_Operators>;
  heading: InputMaybe<String_Filter_Operators>;
  id: InputMaybe<Number_Filter_Operators>;
  price: InputMaybe<Number_Filter_Operators>;
  reviews: InputMaybe<Review_Quantifier_Filter>;
  reviews_func: InputMaybe<Count_Function_Filter_Operators>;
  seo: InputMaybe<Seo_Filter>;
  short_heading: InputMaybe<String_Filter_Operators>;
  sku: InputMaybe<String_Filter_Operators>;
  slug: InputMaybe<String_Filter_Operators>;
  sort: InputMaybe<Number_Filter_Operators>;
  stock: InputMaybe<Number_Filter_Operators>;
  updated_at: InputMaybe<Date_Filter_Operators>;
  updated_at_func: InputMaybe<Datetime_Function_Filter_Operators>;
  updated_by: InputMaybe<Id_Filter_Operators>;
};

export type Review = {
  comment: Scalars['String']['output'];
  created_at: Maybe<Scalars['Date']['output']>;
  created_at_func: Maybe<Datetime_Functions>;
  created_by: Maybe<Scalars['ID']['output']>;
  id: Scalars['ID']['output'];
  product: Maybe<Product>;
  rating: Scalars['Int']['output'];
  sort: Maybe<Scalars['Int']['output']>;
  status: Maybe<Scalars['String']['output']>;
  updated_at: Maybe<Scalars['Date']['output']>;
  updated_at_func: Maybe<Datetime_Functions>;
  updated_by: Maybe<Scalars['ID']['output']>;
};


export type ReviewProductArgs = {
  filter: InputMaybe<Product_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type Review_Aggregated = {
  avg: Maybe<Review_Aggregated_Fields>;
  avgDistinct: Maybe<Review_Aggregated_Fields>;
  count: Maybe<Review_Aggregated_Count>;
  countAll: Maybe<Scalars['Int']['output']>;
  countDistinct: Maybe<Review_Aggregated_Count>;
  group: Maybe<Scalars['JSON']['output']>;
  max: Maybe<Review_Aggregated_Fields>;
  min: Maybe<Review_Aggregated_Fields>;
  sum: Maybe<Review_Aggregated_Fields>;
  sumDistinct: Maybe<Review_Aggregated_Fields>;
};

export type Review_Aggregated_Count = {
  comment: Maybe<Scalars['Int']['output']>;
  created_at: Maybe<Scalars['Int']['output']>;
  created_by: Maybe<Scalars['Int']['output']>;
  id: Maybe<Scalars['Int']['output']>;
  product: Maybe<Scalars['Int']['output']>;
  rating: Maybe<Scalars['Int']['output']>;
  sort: Maybe<Scalars['Int']['output']>;
  status: Maybe<Scalars['Int']['output']>;
  updated_at: Maybe<Scalars['Int']['output']>;
  updated_by: Maybe<Scalars['Int']['output']>;
};

export type Review_Aggregated_Fields = {
  id: Maybe<Scalars['Float']['output']>;
  product: Maybe<Scalars['Float']['output']>;
  rating: Maybe<Scalars['Float']['output']>;
  sort: Maybe<Scalars['Float']['output']>;
};

export type Review_Filter = {
  _and: InputMaybe<Array<InputMaybe<Review_Filter>>>;
  _or: InputMaybe<Array<InputMaybe<Review_Filter>>>;
  comment: InputMaybe<String_Filter_Operators>;
  created_at: InputMaybe<Date_Filter_Operators>;
  created_at_func: InputMaybe<Datetime_Function_Filter_Operators>;
  created_by: InputMaybe<Id_Filter_Operators>;
  id: InputMaybe<Number_Filter_Operators>;
  product: InputMaybe<Product_Filter>;
  rating: InputMaybe<Number_Filter_Operators>;
  sort: InputMaybe<Number_Filter_Operators>;
  status: InputMaybe<String_Filter_Operators>;
  updated_at: InputMaybe<Date_Filter_Operators>;
  updated_at_func: InputMaybe<Datetime_Function_Filter_Operators>;
  updated_by: InputMaybe<Id_Filter_Operators>;
};

export type Review_Mutated = {
  data: Maybe<Review>;
  event: Maybe<EventEnum>;
  key: Scalars['ID']['output'];
};

export type Review_Quantifier_Filter = {
  _and: InputMaybe<Array<InputMaybe<Review_Filter>>>;
  _none: InputMaybe<Review_Filter>;
  _or: InputMaybe<Array<InputMaybe<Review_Filter>>>;
  _some: InputMaybe<Review_Filter>;
  comment: InputMaybe<String_Filter_Operators>;
  created_at: InputMaybe<Date_Filter_Operators>;
  created_at_func: InputMaybe<Datetime_Function_Filter_Operators>;
  created_by: InputMaybe<Id_Filter_Operators>;
  id: InputMaybe<Number_Filter_Operators>;
  product: InputMaybe<Product_Filter>;
  rating: InputMaybe<Number_Filter_Operators>;
  sort: InputMaybe<Number_Filter_Operators>;
  status: InputMaybe<String_Filter_Operators>;
  updated_at: InputMaybe<Date_Filter_Operators>;
  updated_at_func: InputMaybe<Datetime_Function_Filter_Operators>;
  updated_by: InputMaybe<Id_Filter_Operators>;
};

export type Seo = {
  categories: Maybe<Array<Maybe<Category>>>;
  categories_func: Maybe<Count_Functions>;
  created_at: Maybe<Scalars['Date']['output']>;
  created_at_func: Maybe<Datetime_Functions>;
  created_by: Maybe<Scalars['ID']['output']>;
  description: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  is_index: Maybe<Scalars['Boolean']['output']>;
  pages: Maybe<Array<Maybe<Page>>>;
  pages_func: Maybe<Count_Functions>;
  products: Maybe<Array<Maybe<Product>>>;
  products_func: Maybe<Count_Functions>;
  sort: Maybe<Scalars['Int']['output']>;
  title: Maybe<Scalars['String']['output']>;
  updated_at: Maybe<Scalars['Date']['output']>;
  updated_at_func: Maybe<Datetime_Functions>;
  updated_by: Maybe<Scalars['ID']['output']>;
};


export type SeoCategoriesArgs = {
  filter: InputMaybe<Category_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type SeoPagesArgs = {
  filter: InputMaybe<Page_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


export type SeoProductsArgs = {
  filter: InputMaybe<Product_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type Seo_Aggregated = {
  avg: Maybe<Seo_Aggregated_Fields>;
  avgDistinct: Maybe<Seo_Aggregated_Fields>;
  count: Maybe<Seo_Aggregated_Count>;
  countAll: Maybe<Scalars['Int']['output']>;
  countDistinct: Maybe<Seo_Aggregated_Count>;
  group: Maybe<Scalars['JSON']['output']>;
  max: Maybe<Seo_Aggregated_Fields>;
  min: Maybe<Seo_Aggregated_Fields>;
  sum: Maybe<Seo_Aggregated_Fields>;
  sumDistinct: Maybe<Seo_Aggregated_Fields>;
};

export type Seo_Aggregated_Count = {
  categories: Maybe<Scalars['Int']['output']>;
  created_at: Maybe<Scalars['Int']['output']>;
  created_by: Maybe<Scalars['Int']['output']>;
  description: Maybe<Scalars['Int']['output']>;
  id: Maybe<Scalars['Int']['output']>;
  is_index: Maybe<Scalars['Int']['output']>;
  pages: Maybe<Scalars['Int']['output']>;
  products: Maybe<Scalars['Int']['output']>;
  sort: Maybe<Scalars['Int']['output']>;
  title: Maybe<Scalars['Int']['output']>;
  updated_at: Maybe<Scalars['Int']['output']>;
  updated_by: Maybe<Scalars['Int']['output']>;
};

export type Seo_Aggregated_Fields = {
  id: Maybe<Scalars['Float']['output']>;
  sort: Maybe<Scalars['Float']['output']>;
};

export type Seo_Filter = {
  _and: InputMaybe<Array<InputMaybe<Seo_Filter>>>;
  _or: InputMaybe<Array<InputMaybe<Seo_Filter>>>;
  categories: InputMaybe<Category_Quantifier_Filter>;
  categories_func: InputMaybe<Count_Function_Filter_Operators>;
  created_at: InputMaybe<Date_Filter_Operators>;
  created_at_func: InputMaybe<Datetime_Function_Filter_Operators>;
  created_by: InputMaybe<Id_Filter_Operators>;
  description: InputMaybe<String_Filter_Operators>;
  id: InputMaybe<Number_Filter_Operators>;
  is_index: InputMaybe<Boolean_Filter_Operators>;
  pages: InputMaybe<Page_Quantifier_Filter>;
  pages_func: InputMaybe<Count_Function_Filter_Operators>;
  products: InputMaybe<Product_Quantifier_Filter>;
  products_func: InputMaybe<Count_Function_Filter_Operators>;
  sort: InputMaybe<Number_Filter_Operators>;
  title: InputMaybe<String_Filter_Operators>;
  updated_at: InputMaybe<Date_Filter_Operators>;
  updated_at_func: InputMaybe<Datetime_Function_Filter_Operators>;
  updated_by: InputMaybe<Id_Filter_Operators>;
};

export type Seo_Mutated = {
  data: Maybe<Seo>;
  event: Maybe<EventEnum>;
  key: Scalars['ID']['output'];
};

export type Settings = {
  created_at: Maybe<Scalars['Date']['output']>;
  created_at_func: Maybe<Datetime_Functions>;
  created_by: Maybe<Scalars['ID']['output']>;
  id: Scalars['ID']['output'];
  logo: Maybe<Directus_Files>;
  updated_at: Maybe<Scalars['Date']['output']>;
  updated_at_func: Maybe<Datetime_Functions>;
  updated_by: Maybe<Scalars['ID']['output']>;
};


export type SettingsLogoArgs = {
  filter: InputMaybe<Directus_Files_Filter>;
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  page: InputMaybe<Scalars['Int']['input']>;
  search: InputMaybe<Scalars['String']['input']>;
  sort: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type Settings_Mutated = {
  data: Maybe<Settings>;
  event: Maybe<EventEnum>;
  key: Scalars['ID']['output'];
};

export type String_Filter_Operators = {
  _contains: InputMaybe<Scalars['String']['input']>;
  _empty: InputMaybe<Scalars['Boolean']['input']>;
  _ends_with: InputMaybe<Scalars['String']['input']>;
  _eq: InputMaybe<Scalars['String']['input']>;
  _icontains: InputMaybe<Scalars['String']['input']>;
  _iends_with: InputMaybe<Scalars['String']['input']>;
  _in: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  _istarts_with: InputMaybe<Scalars['String']['input']>;
  _ncontains: InputMaybe<Scalars['String']['input']>;
  _nempty: InputMaybe<Scalars['Boolean']['input']>;
  _nends_with: InputMaybe<Scalars['String']['input']>;
  _neq: InputMaybe<Scalars['String']['input']>;
  _niends_with: InputMaybe<Scalars['String']['input']>;
  _nin: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  _nistarts_with: InputMaybe<Scalars['String']['input']>;
  _nnull: InputMaybe<Scalars['Boolean']['input']>;
  _nstarts_with: InputMaybe<Scalars['String']['input']>;
  _null: InputMaybe<Scalars['Boolean']['input']>;
  _starts_with: InputMaybe<Scalars['String']['input']>;
};

export type Version_Banner = {
  created_at: Maybe<Scalars['Date']['output']>;
  created_at_func: Maybe<Datetime_Functions>;
  created_by: Maybe<Scalars['ID']['output']>;
  id: Scalars['ID']['output'];
  items: Maybe<Scalars['JSON']['output']>;
  items_func: Maybe<Count_Functions>;
  size: Maybe<Scalars['String']['output']>;
  sort: Maybe<Scalars['Int']['output']>;
  updated_at: Maybe<Scalars['Date']['output']>;
  updated_at_func: Maybe<Datetime_Functions>;
  updated_by: Maybe<Scalars['ID']['output']>;
};

export type Version_Banner_Item = {
  banner: Maybe<Scalars['JSON']['output']>;
  button: Maybe<Scalars['JSON']['output']>;
  caption: Maybe<Scalars['String']['output']>;
  created_at: Maybe<Scalars['Date']['output']>;
  created_at_func: Maybe<Datetime_Functions>;
  created_by: Maybe<Scalars['ID']['output']>;
  description: Maybe<Scalars['String']['output']>;
  file: Maybe<Scalars['JSON']['output']>;
  heading: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  sort: Maybe<Scalars['Int']['output']>;
  updated_at: Maybe<Scalars['Date']['output']>;
  updated_at_func: Maybe<Datetime_Functions>;
  updated_by: Maybe<Scalars['ID']['output']>;
};

export type Version_Banner_Items = {
  banner_id: Maybe<Scalars['JSON']['output']>;
  collection: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  item: Maybe<Scalars['String']['output']>;
  sort: Maybe<Scalars['Int']['output']>;
};

export type Version_Button = {
  banner_items: Maybe<Scalars['JSON']['output']>;
  banner_items_func: Maybe<Count_Functions>;
  created_at: Maybe<Scalars['Date']['output']>;
  created_at_func: Maybe<Datetime_Functions>;
  created_by: Maybe<Scalars['ID']['output']>;
  id: Scalars['ID']['output'];
  label: Scalars['String']['output'];
  link: Scalars['String']['output'];
  sort: Maybe<Scalars['Int']['output']>;
  updated_at: Maybe<Scalars['Date']['output']>;
  updated_at_func: Maybe<Datetime_Functions>;
  updated_by: Maybe<Scalars['ID']['output']>;
};

export type Version_Catalog = {
  created_at: Maybe<Scalars['Date']['output']>;
  created_at_func: Maybe<Datetime_Functions>;
  created_by: Maybe<Scalars['ID']['output']>;
  filters: Maybe<Scalars['JSON']['output']>;
  filters_func: Maybe<Count_Functions>;
  id: Scalars['ID']['output'];
  per_page: Maybe<Scalars['Int']['output']>;
  sort: Maybe<Scalars['Int']['output']>;
  updated_at: Maybe<Scalars['Date']['output']>;
  updated_at_func: Maybe<Datetime_Functions>;
  updated_by: Maybe<Scalars['ID']['output']>;
};

export type Version_Category = {
  created_at: Maybe<Scalars['Date']['output']>;
  created_at_func: Maybe<Datetime_Functions>;
  created_by: Maybe<Scalars['ID']['output']>;
  full_heading: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  image: Maybe<Scalars['JSON']['output']>;
  products: Maybe<Scalars['JSON']['output']>;
  products_func: Maybe<Count_Functions>;
  seo: Maybe<Scalars['JSON']['output']>;
  short_heading: Scalars['String']['output'];
  slug: Scalars['String']['output'];
  sort: Maybe<Scalars['Int']['output']>;
  subheading: Scalars['String']['output'];
  updated_at: Maybe<Scalars['Date']['output']>;
  updated_at_func: Maybe<Datetime_Functions>;
  updated_by: Maybe<Scalars['ID']['output']>;
};

export type Version_Collection = {
  created_at: Maybe<Scalars['Date']['output']>;
  created_at_func: Maybe<Datetime_Functions>;
  created_by: Maybe<Scalars['ID']['output']>;
  excerpt: Maybe<Scalars['String']['output']>;
  heading: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  is_slider: Maybe<Scalars['Boolean']['output']>;
  items: Maybe<Scalars['JSON']['output']>;
  items_func: Maybe<Count_Functions>;
  size: Maybe<Scalars['String']['output']>;
  sort: Maybe<Scalars['Int']['output']>;
  updated_at: Maybe<Scalars['Date']['output']>;
  updated_at_func: Maybe<Datetime_Functions>;
  updated_by: Maybe<Scalars['ID']['output']>;
};

export type Version_Collection_Items = {
  collection_id: Maybe<Scalars['JSON']['output']>;
  id: Scalars['ID']['output'];
  item: Maybe<Scalars['String']['output']>;
  sort: Maybe<Scalars['Int']['output']>;
  type: Maybe<Scalars['String']['output']>;
};

export type Version_Header = {
  created_at: Maybe<Scalars['Date']['output']>;
  created_at_func: Maybe<Datetime_Functions>;
  created_by: Maybe<Scalars['ID']['output']>;
  id: Scalars['ID']['output'];
  marquee: Maybe<Scalars['JSON']['output']>;
  marquee_func: Maybe<Count_Functions>;
  menu: Maybe<Scalars['JSON']['output']>;
  menu_func: Maybe<Count_Functions>;
  updated__at: Maybe<Scalars['Date']['output']>;
  updated__at_func: Maybe<Datetime_Functions>;
  updated_by: Maybe<Scalars['ID']['output']>;
};

export type Version_Page = {
  body: Maybe<Scalars['JSON']['output']>;
  body_func: Maybe<Count_Functions>;
  created_at: Maybe<Scalars['Date']['output']>;
  created_at_func: Maybe<Datetime_Functions>;
  created_by: Maybe<Scalars['ID']['output']>;
  id: Scalars['ID']['output'];
  seo: Maybe<Scalars['JSON']['output']>;
  slug: Scalars['String']['output'];
  sort: Maybe<Scalars['Int']['output']>;
  updated_at: Maybe<Scalars['Date']['output']>;
  updated_at_func: Maybe<Datetime_Functions>;
  updated_by: Maybe<Scalars['ID']['output']>;
};

export type Version_Page_Body = {
  id: Scalars['ID']['output'];
  item: Maybe<Scalars['String']['output']>;
  page_id: Maybe<Scalars['JSON']['output']>;
  sort: Maybe<Scalars['Int']['output']>;
  type: Maybe<Scalars['String']['output']>;
};

export type Version_Post = {
  created_at: Maybe<Scalars['Date']['output']>;
  created_at_func: Maybe<Datetime_Functions>;
  created_by: Maybe<Scalars['ID']['output']>;
  id: Scalars['ID']['output'];
  sort: Maybe<Scalars['Int']['output']>;
  status: Maybe<Scalars['String']['output']>;
  updated_at: Maybe<Scalars['Date']['output']>;
  updated_at_func: Maybe<Datetime_Functions>;
  updated_by: Maybe<Scalars['ID']['output']>;
};

export type Version_Product = {
  average_rating: Maybe<Scalars['Float']['output']>;
  categories: Maybe<Scalars['JSON']['output']>;
  categories_func: Maybe<Count_Functions>;
  compare_price: Maybe<Scalars['Int']['output']>;
  created_at: Maybe<Scalars['Date']['output']>;
  created_at_func: Maybe<Datetime_Functions>;
  created_by: Maybe<Scalars['ID']['output']>;
  description: Maybe<Scalars['String']['output']>;
  files: Maybe<Scalars['JSON']['output']>;
  files_func: Maybe<Count_Functions>;
  heading: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  price: Scalars['Int']['output'];
  reviews: Maybe<Scalars['JSON']['output']>;
  reviews_func: Maybe<Count_Functions>;
  seo: Maybe<Scalars['JSON']['output']>;
  short_heading: Scalars['String']['output'];
  sku: Scalars['String']['output'];
  slug: Scalars['String']['output'];
  sort: Maybe<Scalars['Int']['output']>;
  stock: Scalars['Int']['output'];
  updated_at: Maybe<Scalars['Date']['output']>;
  updated_at_func: Maybe<Datetime_Functions>;
  updated_by: Maybe<Scalars['ID']['output']>;
};

export type Version_Product_Category = {
  category_id: Maybe<Scalars['JSON']['output']>;
  id: Scalars['ID']['output'];
  product_id: Maybe<Scalars['JSON']['output']>;
};

export type Version_Product_Files = {
  directus_files_id: Maybe<Scalars['JSON']['output']>;
  id: Scalars['ID']['output'];
  product_id: Maybe<Scalars['JSON']['output']>;
  sort: Maybe<Scalars['Int']['output']>;
};

export type Version_Review = {
  comment: Scalars['String']['output'];
  created_at: Maybe<Scalars['Date']['output']>;
  created_at_func: Maybe<Datetime_Functions>;
  created_by: Maybe<Scalars['ID']['output']>;
  id: Scalars['ID']['output'];
  product: Maybe<Scalars['JSON']['output']>;
  rating: Scalars['Int']['output'];
  sort: Maybe<Scalars['Int']['output']>;
  status: Maybe<Scalars['String']['output']>;
  updated_at: Maybe<Scalars['Date']['output']>;
  updated_at_func: Maybe<Datetime_Functions>;
  updated_by: Maybe<Scalars['ID']['output']>;
};

export type Version_Seo = {
  categories: Maybe<Scalars['JSON']['output']>;
  categories_func: Maybe<Count_Functions>;
  created_at: Maybe<Scalars['Date']['output']>;
  created_at_func: Maybe<Datetime_Functions>;
  created_by: Maybe<Scalars['ID']['output']>;
  description: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  is_index: Maybe<Scalars['Boolean']['output']>;
  pages: Maybe<Scalars['JSON']['output']>;
  pages_func: Maybe<Count_Functions>;
  products: Maybe<Scalars['JSON']['output']>;
  products_func: Maybe<Count_Functions>;
  sort: Maybe<Scalars['Int']['output']>;
  title: Maybe<Scalars['String']['output']>;
  updated_at: Maybe<Scalars['Date']['output']>;
  updated_at_func: Maybe<Datetime_Functions>;
  updated_by: Maybe<Scalars['ID']['output']>;
};

export type Version_Settings = {
  created_at: Maybe<Scalars['Date']['output']>;
  created_at_func: Maybe<Datetime_Functions>;
  created_by: Maybe<Scalars['ID']['output']>;
  id: Scalars['ID']['output'];
  logo: Maybe<Scalars['JSON']['output']>;
  updated_at: Maybe<Scalars['Date']['output']>;
  updated_at_func: Maybe<Datetime_Functions>;
  updated_by: Maybe<Scalars['ID']['output']>;
};

export type DirectusLayoutQueryVariables = Exact<{ [key: string]: never; }>;


export type DirectusLayoutQuery = { header: { marquee: any, menu: any }, settings: { logo: { filename_disk: string, description: string } } };

export type DirectusPageQueryVariables = Exact<{
  slug: Scalars['String']['input'];
}>;


export type DirectusPageQuery = { page: Array<{ body: Array<{ type: string, item:
        | { size: string, items: Array<{ caption: string, heading: string, description: string, button: { label: string, link: string }, file: { type: string, filename_disk: string, description: string } }> }
        | { is_slider: boolean, size: string, heading: string, excerpt: string, items: Array<{ type: string, item:
              | { short_heading: string, subheading: string, slug: string, image: { filename_disk: string, description: string } }
              | { id: string, short_heading: string, slug: string, price: number, compare_price: number, stock: number, average_rating: number, files: Array<{ directus_files_id: { filename_disk: string, description: string } }>, categories: Array<{ category_id: { subheading: string } }>, reviews_func: { count: number } }
              | Record<PropertyKey, never>
             }> }
        | Record<PropertyKey, never>
       }> }> };

export type DirectusPageSeoQueryVariables = Exact<{
  slug: Scalars['String']['input'];
}>;


export type DirectusPageSeoQuery = { page: Array<{ seo: { title: string, description: string, is_index: boolean } }> };

export type BannerFragment = { size: string, items: Array<{ caption: string, heading: string, description: string, button: { label: string, link: string }, file: { type: string, filename_disk: string, description: string } }> };

export type BannerItemFragment = { caption: string, heading: string, description: string, button: { label: string, link: string }, file: { type: string, filename_disk: string, description: string } };

export type ButtonFragment = { label: string, link: string };

export type CatalogFragment = { per_page: number, filters: any };

export type CategoryFragment = { short_heading: string, subheading: string, slug: string, image: { filename_disk: string, description: string } };

export type CollectionFragment = { is_slider: boolean, size: string, heading: string, excerpt: string, items: Array<{ type: string, item:
      | { short_heading: string, subheading: string, slug: string, image: { filename_disk: string, description: string } }
      | { id: string, short_heading: string, slug: string, price: number, compare_price: number, stock: number, average_rating: number, files: Array<{ directus_files_id: { filename_disk: string, description: string } }>, categories: Array<{ category_id: { subheading: string } }>, reviews_func: { count: number } }
      | Record<PropertyKey, never>
     }> };

export type FileFragment = { type: string, filename_disk: string, description: string };

export type HeaderFragment = { marquee: any, menu: any };

export type ImageFragment = { filename_disk: string, description: string };

export type PageFragment = { body: Array<{ type: string, item:
      | { size: string, items: Array<{ caption: string, heading: string, description: string, button: { label: string, link: string }, file: { type: string, filename_disk: string, description: string } }> }
      | { is_slider: boolean, size: string, heading: string, excerpt: string, items: Array<{ type: string, item:
            | { short_heading: string, subheading: string, slug: string, image: { filename_disk: string, description: string } }
            | { id: string, short_heading: string, slug: string, price: number, compare_price: number, stock: number, average_rating: number, files: Array<{ directus_files_id: { filename_disk: string, description: string } }>, categories: Array<{ category_id: { subheading: string } }>, reviews_func: { count: number } }
            | Record<PropertyKey, never>
           }> }
      | Record<PropertyKey, never>
     }> };

export type ProductFragment = { id: string, short_heading: string, slug: string, price: number, compare_price: number, stock: number, average_rating: number, files: Array<{ directus_files_id: { filename_disk: string, description: string } }>, categories: Array<{ category_id: { subheading: string } }>, reviews_func: { count: number } };

export type SeoFragment = { title: string, description: string, is_index: boolean };

export type SettingsFragment = { logo: { filename_disk: string, description: string } };

export const CatalogFragmentDoc = gql`
    fragment Catalog on catalog {
  per_page
  filters
}
    `;
export const HeaderFragmentDoc = gql`
    fragment Header on header {
  marquee
  menu
}
    `;
export const ButtonFragmentDoc = gql`
    fragment Button on button {
  label
  link
}
    `;
export const ImageFragmentDoc = gql`
    fragment Image on directus_files {
  filename_disk
  description
}
    `;
export const FileFragmentDoc = gql`
    fragment File on directus_files {
  ...Image
  type
}
    ${ImageFragmentDoc}`;
export const BannerItemFragmentDoc = gql`
    fragment BannerItem on banner_item {
  caption
  heading
  description
  button {
    ...Button
  }
  file {
    ...File
  }
}
    ${ButtonFragmentDoc}
${FileFragmentDoc}`;
export const BannerFragmentDoc = gql`
    fragment Banner on banner {
  size
  items {
    ...BannerItem
  }
}
    ${BannerItemFragmentDoc}`;
export const ProductFragmentDoc = gql`
    fragment Product on product {
  id
  short_heading
  slug
  price
  compare_price
  stock
  average_rating
  files(limit: 1) {
    directus_files_id {
      ...Image
    }
  }
  categories(limit: 1) {
    category_id {
      subheading
    }
  }
  reviews_func {
    count
  }
}
    ${ImageFragmentDoc}`;
export const CategoryFragmentDoc = gql`
    fragment Category on category {
  short_heading
  subheading
  slug
  image {
    ...Image
  }
}
    ${ImageFragmentDoc}`;
export const CollectionFragmentDoc = gql`
    fragment Collection on collection {
  is_slider
  size
  heading
  excerpt
  items {
    type
    item {
      ... on product {
        ...Product
      }
      ... on category {
        ...Category
      }
    }
  }
}
    ${ProductFragmentDoc}
${CategoryFragmentDoc}`;
export const PageFragmentDoc = gql`
    fragment Page on page {
  body {
    type
    item {
      ... on banner {
        ...Banner
      }
      ... on collection {
        ...Collection
      }
    }
  }
}
    ${BannerFragmentDoc}
${CollectionFragmentDoc}`;
export const SeoFragmentDoc = gql`
    fragment Seo on seo {
  title
  description
  is_index
}
    `;
export const SettingsFragmentDoc = gql`
    fragment Settings on settings {
  logo {
    ...Image
  }
}
    ${ImageFragmentDoc}`;
export const DirectusLayoutDocument = gql`
    query DirectusLayout {
  header {
    ...Header
  }
  settings {
    ...Settings
  }
}
    ${HeaderFragmentDoc}
${SettingsFragmentDoc}`;

/**
 * __useDirectusLayoutQuery__
 *
 * To run a query within a React component, call `useDirectusLayoutQuery` and pass it any options that fit your needs.
 * When your component renders, `useDirectusLayoutQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useDirectusLayoutQuery({
 *   variables: {
 *   },
 * });
 */
export function useDirectusLayoutQuery(baseOptions?: Apollo.QueryHookOptions<DirectusLayoutQuery, DirectusLayoutQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<DirectusLayoutQuery, DirectusLayoutQueryVariables>(DirectusLayoutDocument, options);
      }
export function useDirectusLayoutLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<DirectusLayoutQuery, DirectusLayoutQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<DirectusLayoutQuery, DirectusLayoutQueryVariables>(DirectusLayoutDocument, options);
        }
// @ts-ignore
export function useDirectusLayoutSuspenseQuery(baseOptions?: Apollo.SuspenseQueryHookOptions<DirectusLayoutQuery, DirectusLayoutQueryVariables>): Apollo.UseSuspenseQueryResult<DirectusLayoutQuery, DirectusLayoutQueryVariables>;
export function useDirectusLayoutSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<DirectusLayoutQuery, DirectusLayoutQueryVariables>): Apollo.UseSuspenseQueryResult<DirectusLayoutQuery | undefined, DirectusLayoutQueryVariables>;
export function useDirectusLayoutSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<DirectusLayoutQuery, DirectusLayoutQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<DirectusLayoutQuery, DirectusLayoutQueryVariables>(DirectusLayoutDocument, options);
        }
export type DirectusLayoutQueryHookResult = ReturnType<typeof useDirectusLayoutQuery>;
export type DirectusLayoutLazyQueryHookResult = ReturnType<typeof useDirectusLayoutLazyQuery>;
export type DirectusLayoutSuspenseQueryHookResult = ReturnType<typeof useDirectusLayoutSuspenseQuery>;
export type DirectusLayoutQueryResult = Apollo.QueryResult<DirectusLayoutQuery, DirectusLayoutQueryVariables>;
export const DirectusPageDocument = gql`
    query DirectusPage($slug: String!) {
  page(filter: {slug: {_eq: $slug}}) {
    ...Page
  }
}
    ${PageFragmentDoc}`;

/**
 * __useDirectusPageQuery__
 *
 * To run a query within a React component, call `useDirectusPageQuery` and pass it any options that fit your needs.
 * When your component renders, `useDirectusPageQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useDirectusPageQuery({
 *   variables: {
 *      slug: // value for 'slug'
 *   },
 * });
 */
export function useDirectusPageQuery(baseOptions: Apollo.QueryHookOptions<DirectusPageQuery, DirectusPageQueryVariables> & ({ variables: DirectusPageQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<DirectusPageQuery, DirectusPageQueryVariables>(DirectusPageDocument, options);
      }
export function useDirectusPageLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<DirectusPageQuery, DirectusPageQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<DirectusPageQuery, DirectusPageQueryVariables>(DirectusPageDocument, options);
        }
// @ts-ignore
export function useDirectusPageSuspenseQuery(baseOptions?: Apollo.SuspenseQueryHookOptions<DirectusPageQuery, DirectusPageQueryVariables>): Apollo.UseSuspenseQueryResult<DirectusPageQuery, DirectusPageQueryVariables>;
export function useDirectusPageSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<DirectusPageQuery, DirectusPageQueryVariables>): Apollo.UseSuspenseQueryResult<DirectusPageQuery | undefined, DirectusPageQueryVariables>;
export function useDirectusPageSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<DirectusPageQuery, DirectusPageQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<DirectusPageQuery, DirectusPageQueryVariables>(DirectusPageDocument, options);
        }
export type DirectusPageQueryHookResult = ReturnType<typeof useDirectusPageQuery>;
export type DirectusPageLazyQueryHookResult = ReturnType<typeof useDirectusPageLazyQuery>;
export type DirectusPageSuspenseQueryHookResult = ReturnType<typeof useDirectusPageSuspenseQuery>;
export type DirectusPageQueryResult = Apollo.QueryResult<DirectusPageQuery, DirectusPageQueryVariables>;
export const DirectusPageSeoDocument = gql`
    query DirectusPageSeo($slug: String!) {
  page(filter: {slug: {_eq: $slug}}) {
    seo {
      ...Seo
    }
  }
}
    ${SeoFragmentDoc}`;

/**
 * __useDirectusPageSeoQuery__
 *
 * To run a query within a React component, call `useDirectusPageSeoQuery` and pass it any options that fit your needs.
 * When your component renders, `useDirectusPageSeoQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useDirectusPageSeoQuery({
 *   variables: {
 *      slug: // value for 'slug'
 *   },
 * });
 */
export function useDirectusPageSeoQuery(baseOptions: Apollo.QueryHookOptions<DirectusPageSeoQuery, DirectusPageSeoQueryVariables> & ({ variables: DirectusPageSeoQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<DirectusPageSeoQuery, DirectusPageSeoQueryVariables>(DirectusPageSeoDocument, options);
      }
export function useDirectusPageSeoLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<DirectusPageSeoQuery, DirectusPageSeoQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<DirectusPageSeoQuery, DirectusPageSeoQueryVariables>(DirectusPageSeoDocument, options);
        }
// @ts-ignore
export function useDirectusPageSeoSuspenseQuery(baseOptions?: Apollo.SuspenseQueryHookOptions<DirectusPageSeoQuery, DirectusPageSeoQueryVariables>): Apollo.UseSuspenseQueryResult<DirectusPageSeoQuery, DirectusPageSeoQueryVariables>;
export function useDirectusPageSeoSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<DirectusPageSeoQuery, DirectusPageSeoQueryVariables>): Apollo.UseSuspenseQueryResult<DirectusPageSeoQuery | undefined, DirectusPageSeoQueryVariables>;
export function useDirectusPageSeoSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<DirectusPageSeoQuery, DirectusPageSeoQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<DirectusPageSeoQuery, DirectusPageSeoQueryVariables>(DirectusPageSeoDocument, options);
        }
export type DirectusPageSeoQueryHookResult = ReturnType<typeof useDirectusPageSeoQuery>;
export type DirectusPageSeoLazyQueryHookResult = ReturnType<typeof useDirectusPageSeoLazyQuery>;
export type DirectusPageSeoSuspenseQueryHookResult = ReturnType<typeof useDirectusPageSeoSuspenseQuery>;
export type DirectusPageSeoQueryResult = Apollo.QueryResult<DirectusPageSeoQuery, DirectusPageSeoQueryVariables>;
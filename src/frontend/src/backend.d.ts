import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface SkinTone {
    base: string;
    undertone: string;
}
export interface BodyType {
    weight: number;
    height: number;
    chestSize: number;
    torsoLength: number;
    bspineCurvature: number;
    shoulderWidth: number;
    hipSize: number;
    waistSize: number;
    armLength: number;
}
export interface Product {
    id: string;
    availableColors: Array<string>;
    name: string;
    thumbnailPath: string;
    tryOnAsset: string;
    category: string;
}
export interface backendInterface {
    getProductDetails(productId: string): Promise<Product>;
    getRecommendations(bodyType: BodyType, skinTone: SkinTone): Promise<Array<Product>>;
    listProducts(): Promise<Array<Product>>;
    tryOnProduct(productId: string): Promise<string>;
}

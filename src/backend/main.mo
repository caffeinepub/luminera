import Text "mo:core/Text";
import Order "mo:core/Order";
import Float "mo:core/Float";
import Array "mo:core/Array";
import Runtime "mo:core/Runtime";

actor {
  module Recommendation {
    public type T = {
      product : Product;
      score : Float;
    };

    public func compare(a : T, b : T) : Order.Order {
      Float.compare(b.score, a.score);
    };
  };

  public type Product = {
    id : Text;
    name : Text;
    category : Text;
    availableColors : [Text];
    thumbnailPath : Text;
    tryOnAsset : Text;
  };

  public type BodyType = {
    height : Float;
    weight : Float;
    torsoLength : Float;
    shoulderWidth : Float;
    armLength : Float;
    chestSize : Float;
    waistSize : Float;
    hipSize : Float;
    bspineCurvature : Float;
  };

  public type SkinTone = {
    base : Text;
    undertone : Text;
  };

  let products = [
    {
      id = "001";
      name = "Light Pink Dress";
      category = "Dress";
      availableColors = ["Pink", "Red", "Blue"];
      thumbnailPath = "/images/products/light-pink-dress-thumbnail.png";
      tryOnAsset = "/assets/tryon/light-pink-dress.glb";
    },
    {
      id = "002";
      name = "Blue Denim Jacket";
      category = "Jacket";
      availableColors = ["Blue", "Black"];
      thumbnailPath = "/images/products/blue-denim-jacket-thumbnail.png";
      tryOnAsset = "/assets/tryon/blue-denim-jacket.glb";
    },
    {
      id = "003";
      name = "White Cotton Shirt";
      category = "Shirt";
      availableColors = ["White", "Blue", "Pink"];
      thumbnailPath = "/images/products/white-cotton-shirt-thumbnail.png";
      tryOnAsset = "/assets/tryon/white-cotton-shirt.glb";
    },
    {
      id = "004";
      name = "Black Pleated Skirt";
      category = "Skirt";
      availableColors = ["Black", "Red"];
      thumbnailPath = "/images/products/black-pleated-skirt-thumbnail.png";
      tryOnAsset = "/assets/tryon/black-pleated-skirt.glb";
    },
    {
      id = "005";
      name = "Beige Button-Up Shirt";
      category = "Shirt";
      availableColors = ["Beige", "Blue"];
      thumbnailPath = "/images/products/beige-button-up-shirt-thumbnail.png";
      tryOnAsset = "/assets/tryon/beige-button-up-shirt.glb";
    },
    {
      id = "006";
      name = "Red Patterned Dress";
      category = "Dress";
      availableColors = ["Red", "Pink", "Beige"];
      thumbnailPath = "/images/products/red-patterned-dress-thumbnail.png";
      tryOnAsset = "/assets/tryon/red-patterned-dress.glb";
    },
    {
      id = "007";
      name = "Blue Chinos Pants";
      category = "Pants";
      availableColors = ["Blue", "Beige"];
      thumbnailPath = "/images/products/blue-chinos-pants-thumbnail.png";
      tryOnAsset = "/assets/tryon/blue-chinos-pants.glb";
    },
    {
      id = "008";
      name = "White Sneakers";
      category = "Shoes";
      availableColors = ["White", "Blue"];
      thumbnailPath = "/images/products/white-sneakers-thumbnail.png";
      tryOnAsset = "/assets/tryon/white-sneakers.glb";
    },
    {
      id = "009";
      name = "Blue Denim Skirt";
      category = "Skirt";
      availableColors = ["Blue", "White"];
      thumbnailPath = "/images/products/blue-denim-skirt-thumbnail.png";
      tryOnAsset = "/assets/tryon/blue-denim-skirt.glb";
    },
    {
      id = "010";
      name = "Pink Sports Top";
      category = "Shirt";
      availableColors = ["Pink", "Blue"];
      thumbnailPath = "/images/products/pink-sports-top-thumbnail.png";
      tryOnAsset = "/assets/tryon/pink-sports-top.glb";
    },
    {
      id = "011";
      name = "Navy Blue T-Shirt";
      category = "Shirt";
      availableColors = ["Blue", "White"];
      thumbnailPath = "/images/products/navy-blue-t-shirt-thumbnail.png";
      tryOnAsset = "/assets/tryon/navy-blue-t-shirt.glb";
    },
    {
      id = "012";
      name = "White Denim Jeans";
      category = "Pants";
      availableColors = ["White", "Blue"];
      thumbnailPath = "/images/products/white-denim-jeans-thumbnail.png";
      tryOnAsset = "/assets/tryon/white-denim-jeans.glb";
    },
    {
      id = "013";
      name = "Light Blue Hoodie";
      category = "Hoodie";
      availableColors = ["Blue", "White"];
      thumbnailPath = "/images/products/light-blue-hoodie-thumbnail.png";
      tryOnAsset = "/assets/tryon/light-blue-hoodie.glb";
    },
    {
      id = "014";
      name = "Navy Blue Polo Shirt";
      category = "Shirt";
      availableColors = ["Blue", "White"];
      thumbnailPath = "/images/products/navy-blue-polo-shirt-thumbnail.png";
      tryOnAsset = "/assets/tryon/navy-blue-polo-shirt.glb";
    },
    {
      id = "015";
      name = "White Running Shoes";
      category = "Shoes";
      availableColors = ["White", "Blue"];
      thumbnailPath = "/images/products/white-running-shoes-thumbnail.png";
      tryOnAsset = "/assets/tryon/white-running-shoes.glb";
    },
    {
      id = "016";
      name = "Blue Bomber Jacket";
      category = "Jacket";
      availableColors = ["Blue", "Black"];
      thumbnailPath = "/images/products/blue-bomber-jacket-thumbnail.png";
      tryOnAsset = "/assets/tryon/blue-bomber-jacket.glb";
    },
    {
      id = "017";
      name = "White Tank Top";
      category = "Shirt";
      availableColors = ["White", "Blue"];
      thumbnailPath = "/images/products/white-tank-top-thumbnail.png";
      tryOnAsset = "/assets/tryon/white-tank-top.glb";
    },
    {
      id = "018";
      name = "Blue Athletic Shorts";
      category = "Shorts";
      availableColors = ["Blue", "White"];
      thumbnailPath = "/images/products/blue-athletic-shorts-thumbnail.png";
      tryOnAsset = "/assets/tryon/blue-athletic-shorts.glb";
    },
    {
      id = "019";
      name = "Navy Blue Cardigan";
      category = "Cardigan";
      availableColors = ["Blue", "White"];
      thumbnailPath = "/images/products/navy-blue-cardigan-thumbnail.png";
      tryOnAsset = "/assets/tryon/navy-blue-cardigan.glb";
    },
    {
      id = "020";
      name = "White Slip-On Shoes";
      category = "Shoes";
      availableColors = ["White", "Blue"];
      thumbnailPath = "/images/products/white-slip-on-shoes-thumbnail.png";
      tryOnAsset = "/assets/tryon/white-slip-on-shoes.glb";
    },
  ];

  public query ({ caller }) func listProducts() : async [Product] {
    products;
  };

  public query ({ caller }) func getProductDetails(productId : Text) : async Product {
    switch (products.find(func(product) { product.id == productId })) {
      case (null) { Runtime.trap("Product not found") };
      case (?product) { product };
    };
  };

  // Checks if product color is in the skin tone's recommended colors
  func colorMatchesSkinTone(color : Text, skinTone : SkinTone) : Bool {
    let coolColors = ["Blue", "Pink", "Navy", "Purple", "Blue", "Sky", "Lavender", "Aqua", "Sapphire", "Tangerine"];
    let warmColors = ["Red", "Orange", "Yellow", "Beige", "Coral", "Cream", "Turquoise", "Apricot", "Olive", "Peach", "Amber"];

    let isCoolSkin = skinTone.base == "Cool";
    let isNeutralSkin = skinTone.base == "Neutral";

    let undertoneMatches = switch (skinTone.undertone) {
      case ("Cool") { color == "Blue" or color == "Bold Blue" or color == "Light Pink" };
      case ("Warm") { color == "Red" or color == "Beige" };
      case ("Neutral") { color == "White" or color == "Gray" or color == "Basic" };
      case (_) { false };
    };

    let isMatch = if (isCoolSkin or isNeutralSkin and undertoneMatches) {
      true;
    } else {
      coolColors.any(func(coolColor) { coolColor == color });
    };

    func colorMatches(color : Text, colorList : [Text], skinTypePositive : Bool) : Bool {
      colorList.any(func(c) { c == color }) and skinTypePositive
    };

    if (not isMatch) {
      let warmColorMatch = colorMatches(color, warmColors, not isCoolSkin);
      let neutralColorMatch = colorMatches(color, ["Gray", "White", "Black", "Basic"], isNeutralSkin);
      warmColorMatch or neutralColorMatch;
    } else {
      isMatch;
    };
  };

  func recommendWeight(product : Product, bodyType : BodyType) : Float {
    let base = if (product.category != "Shirt" or product.category == "Skirt") {
      1.0;
    } else if (bodyType.chestSize > 85.0 and bodyType.waistSize > 70.0) {
      0.8;
    } else {
      1.0;
    };

    if (product.name.contains(#text("Sleeveless"))) {
      if (bodyType.armLength < 66.0 or bodyType.shoulderWidth < 40.0) {
        base * 1.2;
      } else {
        base * 1.05;
      };
    } else if (product.name.contains(#text("V-Neck"))) {
      if (bodyType.chestSize > 120.0 and bodyType.shoulderWidth > 45.0) {
        base * 1.15;
      } else if (product.category == "Shirt" and bodyType.chestSize < 120.0 and bodyType.shoulderWidth < 45.0) {
        base * 1.08;
      } else {
        base * 0.95;
      };
    } else if (product.name.contains(#text("Short"))) {
      if (bodyType.hipSize > 60.0 or bodyType.hipSize > 100.0) {
        base * 1.25;
      } else {
        base * 1.08;
      };
    } else {
      base;
    };
  };

  func computeAdaptabilityBonus(product : Product, bodyType : BodyType, skinTone : SkinTone) : Float {
    let isJacketOrShirt = product.category == "Jacket" or product.category == "Shirt";
    let lightSkin = skinTone.base == "Light";

    if (isJacketOrShirt and (bodyType.shoulderWidth > 41.5 and bodyType.chestSize > 90.0)) {
      0.08;
    } else if (isJacketOrShirt and lightSkin) {
      0.04;
    } else if (isWaistDefining(product) and isHourglassSilhouette(bodyType)) {
      0.06;
    } else if (isFlowy(product) and hasAndrogynousBodyType(bodyType)) {
      0.08;
    } else if (product.name.contains(#text("Draped")) and isKindOfTriangle(bodyType)) {
      0.09;
    } else if (product.name.contains(#text("Jacket"))) {
      0.10;
    } else {
      0.12;
    };
  };

  func isWaistDefining(product : Product) : Bool {
    product.category == "Shirt" or product.name.contains(#text("Tailored Button-up")) or product.name.contains(#text("Tailored Shirt")) or product.name.contains(#text("Cropped")) or product.name.contains(#text("Blazer"));
  };

  func isFlowy(product : Product) : Bool {
    product.name.contains(#text("Flowy")) or product.name.contains(#text("Loose Fit")) or product.name.contains(#text("Relaxed")) or product.name.contains(#text("Ruffled")) or product.category == "Skirt";
  };

  func isHourglassSilhouette(bodyType : BodyType) : Bool {
    bodyType.waistSize < 80.0 and bodyType.hipSize > 90.0 and bodyType.chestSize > 85.0
  };

  func hasAndrogynousBodyType(bodyType : BodyType) : Bool {
    bodyType.waistSize > 70.0 and bodyType.hipSize > 80.0 and bodyType.chestSize > 60.0
  };

  func isKindOfTriangle(bodyType : BodyType) : Bool {
    bodyType.waistSize > 80.0 and bodyType.hipSize > 90.0 and bodyType.chestSize > 65.0
  };

  public query ({ caller }) func getRecommendations(bodyType : BodyType, skinTone : SkinTone) : async [Product] {
    let filteredProducts = products.filter(
      func(product) {
        product.availableColors.any(func(color) { colorMatchesSkinTone(color, skinTone) });
      }
    );

    let scoredRecommendations = filteredProducts.map(
      func(product) {
        {
          product;
          score = computeScore(product, bodyType, skinTone);
        };
      }
    );

    let sortedByScore = scoredRecommendations.sort();

    let recommendedProducts = sortedByScore.map(
      func(rec) { rec.product }
    );

    recommendedProducts;
  };

  public query ({ caller }) func tryOnProduct(productId : Text) : async Text {
    switch (products.find(func(product) { product.id == productId })) {
      case (null) { Runtime.trap("Product not found") };
      case (?product) { product.tryOnAsset };
    };
  };

  func computeScore(product : Product, bodyType : BodyType, skinTone : SkinTone) : Float {
    let colorMatch = product.availableColors.find(
      func(color) { colorMatchesSkinTone(color, skinTone) }
    );
    let colorScore = switch (colorMatch) {
      case (?_) { 1.2 };
      case (null) { 0.8 };
    };

    let fitScore = recommendWeight(product, bodyType);

    let adaptabilityBonus = computeAdaptabilityBonus(product, bodyType, skinTone);

    colorScore * fitScore + adaptabilityBonus;
  };
};

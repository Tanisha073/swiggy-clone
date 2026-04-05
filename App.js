
import React from "react";
import ReactDOM from "react-dom/client";



/*

<div id=parent>np
  <div id = child
    <h1> i am a h1 tag </h1>
    <h2> u am a h2 tag </h2>
    </div>
   </div>
   <div id = child
    <h1> i am a h1 tag </h1>
    <h2> u am a h2 tag </h2>
    </div>
   </div>
   
   */

// const parent = React.createElement(
//         "div", {id: "parent"}, 
//         [React.createElement("div", {id: "child" , key: "child1"}, 
//                 [React.createElement("h1",{key: "h1-1"}, "i am a h1 tag"),  React.createElement("h2",{key: "h2-1"}, "i am a h2 tag")]
// ), React.createElement("div", {id: "child2" , key: "child2"}, 
//                 [React.createElement("h1",{key: "h1-2"}, "i am a h1 tag"),  React.createElement("h2",{key: "h2-2" }, "i am a h2 tag")]
// )]
// );

// const heading = React.createElement("h1",{ id: "heading" , xyz: "abc" }, "hello from react");

// console.log(parent)
// const root = ReactDOM.createRoot(document.getElementById("root"));
// root.render(parent);

// Ep- 3- start from scartch now


// const heading = React.createElement(
//   "h1",
//   {id:"heading"},
//   "namaste react"
// );
// console.log(heading)

 // we wrap jsx () so that babel understand its one 
// const elem = <span>inside react element </span>

// const jsxheading = (
// <h1 className="head" tabIndex= "5">
// {elem}
//  Namaste react using JSX</h1>)

// const fn = () => true;

// const fn2 = () => { true;};

// const fn3 = () => {
//   return true;
// }
// fn, fn2, fn3 are all same


// React Functional compoment

// const HeadingComponent = () => {
//   return <h1 className="heading">   functional compoment</h1>;
// };
// both code and component same

// const Title = () => (
//   <h1 className="head">rendered inside heading component 🦋</h1>
// );
// const Title1 = function() { 
//   return ( 
//   <h1 className="head">rendered inside heading component1 🦋</h1>
// ); };

// const number = 10000;

 // component composition
// const HeadingComponent2 = () => (
// <div id="conatiner">

// <h2>{ 100+200}</h2>
// {Title()}
// {jsxheading}
// < Title />
// <Title1 />
// <h1 className = "heading"> Heading with functional component 🐻‍❄️ </h1> </div> 
// );


/*
header
  - logo
  - nav items
body
  - search
  -restro(card) container
    - restaurant cards
      - img
      - name of res, cuisines, delivery time
footer
- copyright
- links
- contact
- address   

*/

const Header = () => {
  
   return (
      <div className="header">
      <div className="logo-container">
         <img className="logo" src="https://thumbs.dreamstime.com/z/food-delivery-logo-design-template-fast-delivery-service-sign-food-delivery-app-vector-logo-design-template-167491511.jpg?ct=jpeg"></img>
      </div>
      <div className="nav-items">
         <ul>
            <li>Home</li>
            <li>About Us</li>
            <li>Contact Us</li>
            <li>🛒</li>
         </ul>
      </div>
      </div>
   )
}

  

const Restaurant = (props) => {
   const {resData} = props;
   console.log(props);
   return (
      <div className="res-card" style={{
   backgroundColor: "#f0f0f0"
}}>
      <img className="res-logo" alt="res-logo" src={"https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/" + resData.card.card.info.cloudinaryImageId.trim()}></img>
      <h3>{resData.card.card.info.name}</h3>
      <h4>{resData.card.card.info.cuisines.join(", ")}</h4>
      <h4>{resData.card.card.info.avgRating}</h4>
      <h4>{resData.card.card.info.costForTwo}</h4>
      <h4>{resData.card.card.info.sla.deliveryTime}</h4>

      </div>
   )
}

const ResObj =  [
      {
        "card": {
          "card": {
            "@type": "type.googleapis.com/swiggy.gandalf.widgets.v2.CollectionMasthead",
            "collectionId": "83661",
            "title": "Desserts",
            "description": "Feast on amazing desserts to satisfy your sweet tooth.",
            "imageId": "COLLECTIONS/IMAGES/MERCH/2024/8/20/05c15369-c8fc-4d35-a823-706bd8b8ce1c_desserts (1).png",
            "aspectRatio": "3.44",
            "cta": {
              "link": "swiggy://collectionV2?collection_id=83661&tags=layout_CCS_Dessert,dessert",
              "type": "collectionv2"
            },
            "type": "COLLECTION_MASTHEAD_TYPE_IMAGE_WITH_TEXT",
            "count": "43 restaurants",
            "navBarConfig": {

            }
          }
        }
      },
      {
        "card": {
          "card": {
            "@type": "type.googleapis.com/swiggy.gandalf.widgets.v2.InlineViewFilterSortWidget",
            "sortConfigs": [
              {
                "key": "relevance",
                "title": "Relevance (Default)",
                "selected": true,
                "defaultSelection": true
              },
              {
                "key": "deliveryTimeAsc",
                "title": "Delivery Time"
              },
              {
                "key": "modelBasedRatingDesc",
                "title": "Rating"
              },
              {
                "key": "costForTwoAsc",
                "title": "Cost: Low to High"
              },
              {
                "key": "costForTwoDesc",
                "title": "Cost: High to Low"
              }
            ],
            "restaurantCount": 43,
            "facetList": [
              {
                "label": "10 Mins Delivery",
                "id": "isRestaurantBolt",
                "selection": "SELECT_TYPE_SINGLESELECT",
                "facetInfo": [
                  {
                    "label": "10 Mins Delivery",
                    "id": "isRestaurantBoltfacetquery0",
                    "analytics": {

                    },
                    "openFilter": true
                  }
                ],
                "viewType": "VIEW_TYPE_FLATTENED",
                "subLabel": "Filter by",
                "icon": "COLLECTIONS/IMAGES/MERCH/2024/12/18/4b2e8903-0e25-401b-8ede-088491b4cfa0_937977a3-b03b-4a9e-8b6a-24937664d1a9_pic.png",
                "selectedIcon": "COLLECTIONS/IMAGES/MERCH/2024/12/26/3072d307-2f8e-471c-862d-d426fb93c0bf_4b2e8903-0e25-401b-8ede-088491b4cfa0_937977a3-b03b-4a9e-8b6a-24937664d1a9_pic.png"
              },
              {
                "label": "Veg/Non-Veg",
                "id": "isVeg",
                "selection": "SELECT_TYPE_MULTISELECT",
                "facetInfo": [
                  {
                    "label": "Non Veg",
                    "id": "isVegfacetquery0",
                    "analytics": {

                    },
                    "openFilter": true
                  },
                  {
                    "label": "Pure Veg",
                    "id": "isVegfacetquery1",
                    "analytics": {

                    },
                    "openFilter": true
                  }
                ],
                "viewType": "VIEW_TYPE_HALF_CARD",
                "subLabel": "Filter by",
                "openFilter": true
              },
              {
                "label": "Ratings",
                "id": "rating",
                "selection": "SELECT_TYPE_MULTISELECT",
                "facetInfo": [
                  {
                    "label": "Ratings",
                    "id": "ratingfacetquery0",
                    "analytics": {

                    },
                    "openFilter": true
                  },
                  {
                    "label": "Ratings 4.0+",
                    "id": "ratingfacetquery1",
                    "analytics": {

                    },
                    "openFilter": true
                  },
                  {
                    "label": "Ratings 4.5+",
                    "id": "ratingfacetquery2",
                    "analytics": {

                    },
                    "openFilter": true
                  }
                ],
                "viewType": "VIEW_TYPE_HALF_CARD",
                "subLabel": "Filter by",
                "openFilter": true
              },
              {
                "label": "Delivery Time",
                "id": "deliveryTime",
                "selection": "SELECT_TYPE_MULTISELECT",
                "facetInfo": [
                  {
                    "label": "Less than 30 mins",
                    "id": "deliveryTimefacetquery0",
                    "analytics": {

                    },
                    "openFilter": true
                  },
                  {
                    "label": "Less than 45 mins",
                    "id": "deliveryTimefacetquery1",
                    "analytics": {

                    },
                    "openFilter": true
                  }
                ],
                "viewType": "VIEW_TYPE_HALF_CARD",
                "subLabel": "Filter by",
                "openFilter": true
              },
              {
                "label": "Cost For Two",
                "id": "costForTwo",
                "selection": "SELECT_TYPE_MULTISELECT",
                "facetInfo": [
                  {
                    "label": "Less than Rs. 300",
                    "id": "costForTwofacetquery0",
                    "analytics": {

                    },
                    "openFilter": true
                  },
                  {
                    "label": "Rs.300 - Rs.600",
                    "id": "costForTwofacetquery1",
                    "analytics": {

                    },
                    "openFilter": true
                  }
                ],
                "viewType": "VIEW_TYPE_HALF_CARD",
                "subLabel": "Filter by",
                "openFilter": true
              }
            ],
            "widgetId": "inlineFacetFilter"
          }
        }
      },
      {
        "card": {
          "card": {
            "@type": "type.googleapis.com/swiggy.gandalf.widgets.v2.GridWidget",
            "layout": {
              "rows": 1,
              "widgetPadding": {
                "left": 16,
                "top": 12,
                "right": 16
              },
              "widgetTheme": {
                "defaultMode": {
                  "backgroundColour": "#FFFFFF",
                  "theme": "THEME_TYPE_LIGHT"
                },
                "darkMode": {
                  "backgroundColour": "#1B3028",
                  "theme": "THEME_TYPE_DARK"
                }
              }
            },
            "id": "restaurantCountWidget",
            "gridElements": {
              "infoWithStyle": {
                "@type": "type.googleapis.com/swiggy.gandalf.widgets.v2.TextBoxV2",
                "text": "Restaurants to explore",
                "headerStyling": {
                  "textSize": 15,
                  "textColor": "text_color_highest_emphasis",
                  "textFontName": "FONT_NAME_HEADER_H5",
                  "maxLines": 1
                }
              }
            }
          }
        }
      },
      {
        "card": {
          "card": {
            "@type": "type.googleapis.com/swiggy.presentation.food.v2.Restaurant",
            "info": {
              "id": "938374",
              "name": "The Dessert Heaven - Pastry, Brownie and Cakes",
              "cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2026/3/10/9501ee2e-b59a-47ee-b924-9105ebc1fe05_938374.JPG",
              "locality": "GOPUR SQUARE",
              "areaName": "SAHJIVAN NAGAR",
              "costForTwo": "₹200 for two",
              "cuisines": [
                "Bakery",
                "Desserts",
                "Beverages",
                "Ice Cream",
                "Sweets",
                "Juices",
                "Bengali"
              ],
              "avgRating": 4.5,
              "veg": true,
              "parentId": "506176",
              "avgRatingString": "4.5",
              "totalRatingsString": "140",
              "promoted": true,
              "adTrackingId": "cid=74ea6ef9-c6ba-412d-ade5-45266d1fd387~p=0~adgrpid=74ea6ef9-c6ba-412d-ade5-45266d1fd387#ag17~mp=SWIGGY_IN~bl=FOOD~aet=RESTAURANT~aeid=938374~plpr=COLLECTION~eid=1ef233d1-b1d7-4efc-9122-b868cdc98778~srvts=1775247398336~collid=83661",
              "sla": {
                "deliveryTime": 28,
                "lastMileTravel": 5.6,
                "serviceability": "SERVICEABLE",
                "slaString": "25-30 mins",
                "lastMileTravelString": "5.6 km",
                "iconType": "ICON_TYPE_EMPTY"
              },
              "availability": {
                "nextCloseTime": "2026-04-04 02:00:00",
                "opened": true
              },
              "badges": {
                "imageBadges": [
                  {
                    "imageId": "v1695133679/badges/Pure_Veg111.png",
                    "description": "pureveg"
                  }
                ]
              },
              "isOpen": true,
              "type": "F",
              "badgesV2": {
                "entityBadges": {
                  "textExtendedBadges": {

                  },
                  "textBased": {

                  },
                  "imageBased": {
                    "badgeObject": [
                      {
                        "attributes": {
                          "imageId": "v1695133679/badges/Pure_Veg111.png",
                          "description": "pureveg",
                          "theme": "light"
                        }
                      }
                    ]
                  }
                }
              },
              "aggregatedDiscountInfoV3": {
                "header": "₹125 OFF",
                "subHeader": "ABOVE ₹499",
                "discountTag": "FLAT DEAL",
                "logoCtx": {
                  "text": "BENEFITS"
                }
              },
              "orderabilityCommunication": {
                "title": {

                },
                "subTitle": {

                },
                "message": {

                },
                "customIcon": {

                },
                "commsStyling": {

                }
              },
              "differentiatedUi": {
                "displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
                "differentiatedUiMediaDetails": {
                  "mediaType": "ADS_MEDIA_ENUM_IMAGE",
                  "lottie": {

                  },
                  "video": {

                  }
                }
              },
              "reviewsSummary": {

              },
              "displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
              "restaurantOfferPresentationInfo": {

              },
              "externalRatings": {
                "aggregatedRating": {
                  "rating": "--"
                }
              },
              "ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
              "campaignId": "74ea6ef9-c6ba-412d-ade5-45266d1fd387"
            },
            "analytics": {

            },
            "cta": {
              "link": "swiggy://menu?restaurant_id=938374&source=collection&query=Dessert",
              "text": "RESTAURANT_MENU",
              "type": "DEEPLINK"
            },
            "widgetId": "collectionV5RestaurantListWidget_SimRestoRelevance_food"
          },
          "relevance": {
            "type": "RELEVANCE_TYPE_ON_MENU_RETURN",
            "sectionId": "MENU_RETURN_FOOD"
          }
        }
      },
      {
        "card": {
          "card": {
            "@type": "type.googleapis.com/swiggy.presentation.food.v2.Restaurant",
            "info": {
              "id": "788716",
              "name": "Frullato",
              "cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2025/9/5/01757b71-929e-4785-8928-5191a7c28daa_788716.JPG",
              "locality": "The Hub Complex",
              "areaName": "Bypass South",
              "costForTwo": "₹300 for two",
              "cuisines": [
                "Beverages",
                "Desserts"
              ],
              "avgRating": 4.6,
              "veg": true,
              "parentId": "84868",
              "avgRatingString": "4.6",
              "totalRatingsString": "740",
              "sla": {
                "deliveryTime": 32,
                "lastMileTravel": 9.6,
                "serviceability": "SERVICEABLE",
                "slaString": "30-35 mins",
                "lastMileTravelString": "9.6 km",
                "iconType": "ICON_TYPE_EMPTY"
              },
              "availability": {
                "nextCloseTime": "2026-04-04 03:00:00",
                "opened": true
              },
              "badges": {

              },
              "isOpen": true,
              "type": "F",
              "badgesV2": {
                "entityBadges": {
                  "imageBased": {

                  },
                  "textExtendedBadges": {

                  },
                  "textBased": {

                  }
                }
              },
              "aggregatedDiscountInfoV3": {
                "header": "₹125 OFF",
                "subHeader": "ABOVE ₹199",
                "discountTag": "FLAT DEAL",
                "logoCtx": {
                  "text": "BENEFITS"
                }
              },
              "orderabilityCommunication": {
                "title": {

                },
                "subTitle": {

                },
                "message": {

                },
                "customIcon": {

                },
                "commsStyling": {

                }
              },
              "differentiatedUi": {
                "displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
                "differentiatedUiMediaDetails": {
                  "mediaType": "ADS_MEDIA_ENUM_IMAGE",
                  "lottie": {

                  },
                  "video": {

                  }
                }
              },
              "reviewsSummary": {

              },
              "displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
              "restaurantOfferPresentationInfo": {

              },
              "externalRatings": {
                "aggregatedRating": {
                  "rating": "--"
                }
              },
              "ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY"
            },
            "analytics": {

            },
            "cta": {
              "link": "swiggy://menu?restaurant_id=788716&source=collection&query=Dessert",
              "text": "RESTAURANT_MENU",
              "type": "DEEPLINK"
            },
            "widgetId": "collectionV5RestaurantListWidget_SimRestoRelevance_food"
          },
          "relevance": {
            "type": "RELEVANCE_TYPE_ON_MENU_RETURN",
            "sectionId": "MENU_RETURN_FOOD"
          }
        }
      },
      {
        "card": {
          "card": {
            "@type": "type.googleapis.com/swiggy.presentation.food.v2.Restaurant",
            "info": {
              "id": "938373",
              "name": "CakeZone Patisserie",
              "cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2026/3/10/6a962921-5c97-49bc-8a46-fccd7a3f2589_938373.JPG",
              "locality": "GOPUR SQUARE",
              "areaName": "SAHJIVAN NAGAR",
              "costForTwo": "₹200 for two",
              "cuisines": [
                "Bakery",
                "Desserts",
                "Beverages",
                "Ice Cream",
                "Sweets",
                "Juices",
                "Bengali"
              ],
              "avgRating": 4.3,
              "parentId": "7003",
              "avgRatingString": "4.3",
              "totalRatingsString": "425",
              "promoted": true,
              "adTrackingId": "cid=d2bfa516-6295-4ae6-8ca2-06fef4fbce68~p=1~adgrpid=d2bfa516-6295-4ae6-8ca2-06fef4fbce68#ag17~mp=SWIGGY_IN~bl=FOOD~aet=RESTAURANT~aeid=938373~plpr=COLLECTION~eid=33e7bbcb-927c-49e1-8bed-6396cbd395d7~srvts=1775247398336~collid=83661",
              "sla": {
                "deliveryTime": 32,
                "lastMileTravel": 5.6,
                "serviceability": "SERVICEABLE",
                "slaString": "30-40 mins",
                "lastMileTravelString": "5.6 km",
                "iconType": "ICON_TYPE_EMPTY"
              },
              "availability": {
                "nextCloseTime": "2026-04-04 02:00:00",
                "opened": true
              },
              "badges": {

              },
              "isOpen": true,
              "type": "F",
              "badgesV2": {
                "entityBadges": {
                  "textBased": {

                  },
                  "imageBased": {

                  },
                  "textExtendedBadges": {

                  }
                }
              },
              "aggregatedDiscountInfoV3": {
                "header": "ITEMS",
                "subHeader": "AT ₹59"
              },
              "orderabilityCommunication": {
                "title": {

                },
                "subTitle": {

                },
                "message": {

                },
                "customIcon": {

                },
                "commsStyling": {

                }
              },
              "differentiatedUi": {
                "displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
                "differentiatedUiMediaDetails": {
                  "mediaType": "ADS_MEDIA_ENUM_IMAGE",
                  "lottie": {

                  },
                  "video": {

                  }
                }
              },
              "reviewsSummary": {

              },
              "displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
              "restaurantOfferPresentationInfo": {

              },
              "externalRatings": {
                "aggregatedRating": {
                  "rating": "--"
                }
              },
              "ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
              "campaignId": "d2bfa516-6295-4ae6-8ca2-06fef4fbce68"
            },
            "analytics": {

            },
            "cta": {
              "link": "swiggy://menu?restaurant_id=938373&source=collection&query=Dessert",
              "text": "RESTAURANT_MENU",
              "type": "DEEPLINK"
            },
            "widgetId": "collectionV5RestaurantListWidget_SimRestoRelevance_food"
          },
          "relevance": {
            "type": "RELEVANCE_TYPE_ON_MENU_RETURN",
            "sectionId": "MENU_RETURN_FOOD"
          }
        }
      },
      {
        "card": {
          "card": {
            "@type": "type.googleapis.com/swiggy.presentation.food.v2.Restaurant",
            "info": {
              "id": "660454",
              "name": "NBC - Nothing Before Coffee",
              "cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2025/5/2/8828bbbf-9b0b-4e1f-9527-18a16ecbdff0_660454.jpg",
              "locality": "Ab road",
              "areaName": "Bypass South",
              "costForTwo": "₹400 for two",
              "cuisines": [
                "Coffee",
                "Fast Food",
                "Cafe"
              ],
              "avgRating": 4.4,
              "veg": true,
              "parentId": "372155",
              "avgRatingString": "4.4",
              "totalRatingsString": "607",
              "sla": {
                "deliveryTime": 36,
                "lastMileTravel": 8.5,
                "serviceability": "SERVICEABLE",
                "slaString": "35-40 mins",
                "lastMileTravelString": "8.5 km",
                "iconType": "ICON_TYPE_EMPTY"
              },
              "availability": {
                "nextCloseTime": "2026-04-04 02:00:00",
                "opened": true
              },
              "badges": {

              },
              "isOpen": true,
              "aggregatedDiscountInfoV2": {

              },
              "type": "F",
              "badgesV2": {
                "entityBadges": {
                  "textBased": {

                  },
                  "imageBased": {

                  },
                  "textExtendedBadges": {

                  }
                }
              },
              "orderabilityCommunication": {
                "title": {

                },
                "subTitle": {

                },
                "message": {

                },
                "customIcon": {

                },
                "commsStyling": {

                }
              },
              "differentiatedUi": {
                "displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
                "differentiatedUiMediaDetails": {
                  "mediaType": "ADS_MEDIA_ENUM_IMAGE",
                  "lottie": {

                  },
                  "video": {

                  }
                }
              },
              "reviewsSummary": {

              },
              "displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
              "restaurantOfferPresentationInfo": {

              },
              "externalRatings": {
                "aggregatedRating": {
                  "rating": "--"
                }
              },
              "ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY"
            },
            "analytics": {

            },
            "cta": {
              "link": "swiggy://menu?restaurant_id=660454&source=collection&query=Dessert",
              "text": "RESTAURANT_MENU",
              "type": "DEEPLINK"
            },
            "widgetId": "collectionV5RestaurantListWidget_SimRestoRelevance_food"
          },
          "relevance": {
            "type": "RELEVANCE_TYPE_ON_MENU_RETURN",
            "sectionId": "MENU_RETURN_FOOD"
          }
        }
      },
      {
        "card": {
          "card": {
            "@type": "type.googleapis.com/swiggy.presentation.food.v2.Restaurant",
            "info": {
              "id": "773049",
              "name": "Royal Cakes & Mores",
              "cloudinaryImageId": "7884861e69959c4ad9983eeb70726246",
              "locality": "Nehru Nagar",
              "areaName": "New Palasia",
              "costForTwo": "₹150 for two",
              "cuisines": [
                "Bakery"
              ],
              "avgRating": 3.5,
              "veg": true,
              "parentId": "461291",
              "avgRatingString": "3.5",
              "totalRatingsString": "144",
              "promoted": true,
              "adTrackingId": "cid=08581d59-df4d-4488-9f6d-97f9a5898798~p=2~adgrpid=08581d59-df4d-4488-9f6d-97f9a5898798#ag1~mp=SWIGGY_IN~bl=FOOD~aet=RESTAURANT~aeid=773049~plpr=COLLECTION~eid=150ef043-7e9f-4c6c-97f5-4db9f3f74978~srvts=1775247398336~collid=83661",
              "sla": {
                "deliveryTime": 25,
                "lastMileTravel": 6.3,
                "serviceability": "SERVICEABLE",
                "slaString": "25-30 mins",
                "lastMileTravelString": "6.3 km",
                "iconType": "ICON_TYPE_EMPTY"
              },
              "availability": {
                "nextCloseTime": "2026-04-04 02:00:00",
                "opened": true
              },
              "badges": {
                "imageBadges": [
                  {
                    "imageId": "v1695133679/badges/Pure_Veg111.png",
                    "description": "pureveg"
                  }
                ]
              },
              "isOpen": true,
              "type": "F",
              "badgesV2": {
                "entityBadges": {
                  "textBased": {

                  },
                  "imageBased": {
                    "badgeObject": [
                      {
                        "attributes": {
                          "imageId": "v1695133679/badges/Pure_Veg111.png",
                          "description": "pureveg",
                          "theme": "light"
                        }
                      }
                    ]
                  },
                  "textExtendedBadges": {

                  }
                }
              },
              "aggregatedDiscountInfoV3": {
                "header": "70% OFF",
                "subHeader": "UPTO ₹140",
                "logoCtx": {
                  "text": "BENEFITS"
                }
              },
              "orderabilityCommunication": {
                "title": {

                },
                "subTitle": {

                },
                "message": {

                },
                "customIcon": {

                },
                "commsStyling": {

                }
              },
              "differentiatedUi": {
                "displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
                "differentiatedUiMediaDetails": {
                  "mediaType": "ADS_MEDIA_ENUM_IMAGE",
                  "lottie": {

                  },
                  "video": {

                  }
                }
              },
              "reviewsSummary": {

              },
              "displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
              "restaurantOfferPresentationInfo": {

              },
              "externalRatings": {
                "aggregatedRating": {
                  "rating": "--"
                }
              },
              "ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
              "campaignId": "08581d59-df4d-4488-9f6d-97f9a5898798"
            },
            "analytics": {

            },
            "cta": {
              "link": "swiggy://menu?restaurant_id=773049&source=collection&query=Dessert",
              "text": "RESTAURANT_MENU",
              "type": "DEEPLINK"
            },
            "widgetId": "collectionV5RestaurantListWidget_SimRestoRelevance_food"
          },
          "relevance": {
            "type": "RELEVANCE_TYPE_ON_MENU_RETURN",
            "sectionId": "MENU_RETURN_FOOD"
          }
        }
      },
      {
        "card": {
          "card": {
            "@type": "type.googleapis.com/swiggy.presentation.food.v2.Restaurant",
            "info": {
              "id": "102760",
              "name": "Agrawal Icecream And Kulfi",
              "cloudinaryImageId": "udfov0nnvgneti16of7x",
              "locality": "Sarafa Bazaar",
              "areaName": "Sarafa Bazar",
              "costForTwo": "₹200 for two",
              "cuisines": [
                "Ice Cream"
              ],
              "avgRating": 4.3,
              "veg": true,
              "parentId": "473030",
              "avgRatingString": "4.3",
              "totalRatingsString": "679",
              "sla": {
                "deliveryTime": 16,
                "lastMileTravel": 2.1,
                "serviceability": "SERVICEABLE",
                "slaString": "15-20 mins",
                "lastMileTravelString": "2.1 km",
                "iconType": "ICON_TYPE_EMPTY"
              },
              "availability": {
                "nextCloseTime": "2026-04-04 02:15:00",
                "opened": true
              },
              "badges": {
                "imageBadges": [
                  {
                    "imageId": "android/static-assets/icons/big_rx.png",
                    "description": "bolt!"
                  },
                  {
                    "imageId": "v1695133679/badges/Pure_Veg111.png",
                    "description": "pureveg"
                  }
                ]
              },
              "isOpen": true,
              "type": "F",
              "badgesV2": {
                "entityBadges": {
                  "imageBased": {
                    "badgeObject": [
                      {
                        "attributes": {
                          "imageId": "android/static-assets/icons/big_rx.png",
                          "description": "bolt!"
                        }
                      },
                      {
                        "attributes": {
                          "theme": "light",
                          "imageId": "v1695133679/badges/Pure_Veg111.png",
                          "description": "pureveg"
                        }
                      }
                    ]
                  },
                  "textExtendedBadges": {

                  },
                  "textBased": {

                  }
                }
              },
              "aggregatedDiscountInfoV3": {
                "header": "ITEMS",
                "subHeader": "AT ₹65",
                "logoCtx": {
                  "text": "BENEFITS"
                }
              },
              "orderabilityCommunication": {
                "title": {

                },
                "subTitle": {

                },
                "message": {

                },
                "customIcon": {

                },
                "commsStyling": {

                }
              },
              "differentiatedUi": {
                "displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
                "differentiatedUiMediaDetails": {
                  "mediaType": "ADS_MEDIA_ENUM_IMAGE",
                  "lottie": {

                  },
                  "video": {

                  }
                }
              },
              "reviewsSummary": {

              },
              "displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
              "restaurantOfferPresentationInfo": {

              },
              "externalRatings": {
                "aggregatedRating": {
                  "rating": "--"
                }
              },
              "ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY"
            },
            "analytics": {

            },
            "cta": {
              "link": "swiggy://menu?restaurant_id=102760&source=collection&query=Dessert",
              "text": "RESTAURANT_MENU",
              "type": "DEEPLINK"
            },
            "widgetId": "collectionV5RestaurantListWidget_SimRestoRelevance_food"
          },
          "relevance": {
            "type": "RELEVANCE_TYPE_ON_MENU_RETURN",
            "sectionId": "MENU_RETURN_FOOD"
          }
        }
      },
      {
        "card": {
          "card": {
            "@type": "type.googleapis.com/swiggy.presentation.food.v2.Restaurant",
            "info": {
              "id": "749289",
              "name": "Art Of Cake",
              "cloudinaryImageId": "e1114ef2ed8df79fdf4acaee0ec0b040",
              "locality": "Nehru Nagar",
              "areaName": "New Palasia",
              "costForTwo": "₹150 for two",
              "cuisines": [
                "Bakery"
              ],
              "avgRating": 3.4,
              "veg": true,
              "parentId": "397196",
              "avgRatingString": "3.4",
              "totalRatingsString": "249",
              "promoted": true,
              "adTrackingId": "cid=8c501511-fdd4-4627-b280-ed8272a1d9e0~p=3~adgrpid=8c501511-fdd4-4627-b280-ed8272a1d9e0#ag1~mp=SWIGGY_IN~bl=FOOD~aet=RESTAURANT~aeid=749289~plpr=COLLECTION~eid=ce3e02f3-205f-4119-954a-1bc31fb72a0d~srvts=1775247398336~collid=83661",
              "sla": {
                "deliveryTime": 26,
                "lastMileTravel": 6.3,
                "serviceability": "SERVICEABLE",
                "slaString": "25-30 mins",
                "lastMileTravelString": "6.3 km",
                "iconType": "ICON_TYPE_EMPTY"
              },
              "availability": {
                "nextCloseTime": "2026-04-04 02:00:00",
                "opened": true
              },
              "badges": {

              },
              "isOpen": true,
              "type": "F",
              "badgesV2": {
                "entityBadges": {
                  "textBased": {

                  },
                  "imageBased": {

                  },
                  "textExtendedBadges": {

                  }
                }
              },
              "aggregatedDiscountInfoV3": {
                "header": "60% OFF",
                "subHeader": "UPTO ₹120"
              },
              "orderabilityCommunication": {
                "title": {

                },
                "subTitle": {

                },
                "message": {

                },
                "customIcon": {

                },
                "commsStyling": {

                }
              },
              "differentiatedUi": {
                "displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
                "differentiatedUiMediaDetails": {
                  "mediaType": "ADS_MEDIA_ENUM_IMAGE",
                  "lottie": {

                  },
                  "video": {

                  }
                }
              },
              "reviewsSummary": {

              },
              "displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
              "restaurantOfferPresentationInfo": {

              },
              "externalRatings": {
                "aggregatedRating": {
                  "rating": "--"
                }
              },
              "ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
              "campaignId": "8c501511-fdd4-4627-b280-ed8272a1d9e0"
            },
            "analytics": {

            },
            "cta": {
              "link": "swiggy://menu?restaurant_id=749289&source=collection&query=Dessert",
              "text": "RESTAURANT_MENU",
              "type": "DEEPLINK"
            },
            "widgetId": "collectionV5RestaurantListWidget_SimRestoRelevance_food"
          },
          "relevance": {
            "type": "RELEVANCE_TYPE_ON_MENU_RETURN",
            "sectionId": "MENU_RETURN_FOOD"
          }
        }
      },
      {
        "card": {
          "card": {
            "@type": "type.googleapis.com/swiggy.presentation.food.v2.Restaurant",
            "info": {
              "id": "382952",
              "name": "Nafees Cakes And Grill",
              "cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2026/2/16/3abc14cf-f123-4f1c-80e3-0378224d3b06_382952.jpg",
              "locality": "Bhawar Kuan",
              "areaName": "Bhawar Kuan",
              "costForTwo": "₹400 for two",
              "cuisines": [
                "Bakery",
                "Burger",
                "sandwich",
                "Pasta",
                "pizza",
                "Fast Food",
                "shawarma",
                "Beverages",
                "Continental"
              ],
              "avgRating": 4.2,
              "parentId": "576039",
              "avgRatingString": "4.2",
              "totalRatingsString": "2.9K+",
              "sla": {
                "deliveryTime": 36,
                "lastMileTravel": 5.8,
                "serviceability": "SERVICEABLE",
                "slaString": "35-45 mins",
                "lastMileTravelString": "5.8 km",
                "iconType": "ICON_TYPE_EMPTY"
              },
              "availability": {
                "nextCloseTime": "2026-04-04 04:00:00",
                "opened": true
              },
              "badges": {

              },
              "isOpen": true,
              "type": "F",
              "badgesV2": {
                "entityBadges": {
                  "imageBased": {

                  },
                  "textExtendedBadges": {

                  },
                  "textBased": {

                  }
                }
              },
              "aggregatedDiscountInfoV3": {
                "header": "ITEMS",
                "subHeader": "AT ₹119",
                "logoCtx": {
                  "text": "BENEFITS"
                }
              },
              "orderabilityCommunication": {
                "title": {

                },
                "subTitle": {

                },
                "message": {

                },
                "customIcon": {

                },
                "commsStyling": {

                }
              },
              "differentiatedUi": {
                "displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
                "differentiatedUiMediaDetails": {
                  "mediaType": "ADS_MEDIA_ENUM_IMAGE",
                  "lottie": {

                  },
                  "video": {

                  }
                }
              },
              "reviewsSummary": {

              },
              "displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
              "restaurantOfferPresentationInfo": {

              },
              "externalRatings": {
                "aggregatedRating": {
                  "rating": "3.8",
                  "ratingCount": "74"
                },
                "source": "GOOGLE",
                "sourceIconImageId": "v1704440323/google_ratings/rating_google_tag"
              },
              "ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY"
            },
            "analytics": {

            },
            "cta": {
              "link": "swiggy://menu?restaurant_id=382952&source=collection&query=Dessert",
              "text": "RESTAURANT_MENU",
              "type": "DEEPLINK"
            },
            "widgetId": "collectionV5RestaurantListWidget_SimRestoRelevance_food"
          },
          "relevance": {
            "type": "RELEVANCE_TYPE_ON_MENU_RETURN",
            "sectionId": "MENU_RETURN_FOOD"
          }
        }
      } ];


const Body = () => {
   return (
      <div className="body">
         <div className="search">Search</div>
         <div className="res-container">
      <Restaurant  resData= {ResObj}/>
      {/* <Restaurant resName="KFC" cuisine="Burger, Fast Food" />
         <Restaurant />
         <Restaurant />
         <Restaurant />
         <Restaurant />
         <Restaurant />
         <Restaurant />
         <Restaurant />
         <Restaurant />
         <Restaurant />
         <Restaurant />
         <Restaurant />
         <Restaurant />
         <Restaurant />
         <Restaurant />
         <Restaurant />
         <Restaurant />
          */}

         </div>
      </div>
   )
}

 const Applayout = () => {
   return (
      <div className="app">
      <Header />
      <Body />

      </div>
   )
 }


const root = ReactDOM.createRoot(document.getElementById("root"));

 //root.render(jsxheading); // react element render

 // functional component render
 root.render(<Applayout />)


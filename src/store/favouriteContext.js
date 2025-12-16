import { createContext,useState } from "react";

const FavouriteContext = createContext({
    favourites :[],
    totalFavourites:0,
    addFavourite: (meetup) =>{},
    removeFavourite: (meetupId) => {},
    isItemFavourite:(meetupId) => {},
    
})

export function FavouriteContextProvider(props){
    const [ userFavourite,setUserFavourite] = useState([]);

    function addFavouriteHandler(meetup){
        
        setUserFavourite((previousFavourite)=>{
            return previousFavourite.concat(meetup)
        })

    }

    function removeFavouriteHandler(meetupId){
        setUserFavourite((previousFavourite)=>{
            return previousFavourite.filter(meetup => meetup.id !== meetupId)
        })
    }

    function isItemFavouriteHandler(meetupId){
        return userFavourite.some((meetup) => meetup.id === meetupId );

        
    }

    const context = {
        favourites:userFavourite,
        totalFavourites:userFavourite.length,
        addFavourite:addFavouriteHandler,
        removeFavourite:removeFavouriteHandler,
        isItemFavourite:isItemFavouriteHandler,
    }

    return (<FavouriteContext.Provider value={context}>
        {props.children}

    </FavouriteContext.Provider>)

    
}
export default FavouriteContext

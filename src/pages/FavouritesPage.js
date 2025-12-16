import { useContext } from "react";
import FavouriteContext from "../store/favouriteContext";
import MeetupList from "../component/meetup/MeetupList";
function FavouritesPage(){

    const favouriteContext = useContext(FavouriteContext);

    const favourite = favouriteContext.favourites;
    let content;
    if(favourite.length === 0){
        content = <p> No Favourite Meetup yet. Try to add some.</p>

    }else{

       content = <MeetupList meetups={favourite} />
    }
    return (
        <section>
            <h1>FavouritesPage</h1>
            {content}


        </section>
    );
}
export default FavouritesPage
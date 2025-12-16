import classes from './MeetupItem.module.css'
import Card from '../ui/Card';
import { useContext } from 'react';
import FavouriteContext from '../../store/favouriteContext';
function MeetupItem(props) {

    const favouriteContext = useContext(FavouriteContext)

    const isItemFavourite = favouriteContext.isItemFavourite(props.id)


    function toogleFavouriteHandler(){
        const meetupId = props.id

        if(isItemFavourite){
            favouriteContext.removeFavourite(meetupId)
        }else{
            favouriteContext.addFavourite({
                id:meetupId,
                title:props.title,
                image:props.image,
                description:props.description,
                address:props.address,
            })
        }


    }
    return (

        <Card>
            <li className={classes.item}>
                <div className={classes.image}>
                    <img src={props.image} alt={props.title} />
                </div>
                <div className={classes.content}>
                    <h3>{props.title}</h3>
                    <address>{props.address}</address>
                    <p>{props.description}</p>
                </div>
                <div className={classes.actions}>
                    <button onClick={ toogleFavouriteHandler } > { isItemFavourite ? 'Remove from favourite' : ' Add to Favourite' } </button>
                </div>
            </li>
        </Card>
    );

}
export default MeetupItem;
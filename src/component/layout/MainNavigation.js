import { Link } from "react-router-dom";
import classes from './MainNavigation.module.css';
import { useContext } from "react";
import FavouriteContext from "../../store/favouriteContext";
function MainNavigation() {
    const favouriteContext = useContext(FavouriteContext)
    return (
        // <header className= { classes.header }>
        //     <div className={ classes.logo}>
        //         React Meetup
        //     </div>
        //     <nav>
        //         <ul>
        //             <li>
        //                 <Link to="/">AllMeetups</Link>
        //             </li>
        //             <li>
        //                 <Link to="/new-meetup">NewMeetupPage</Link>
        //             </li>
        //             <li>
        //                 <Link to="/favourite">FavouritesPage</Link>
        //                 <span className={classes.badge}>{favouriteContext.totalFavourites}</span>
        //             </li>
        //         </ul>
        //     </nav>
        // </header>

        <nav class="navbar navbar-expand-lg navbar-light bg-light">
  <div class="container-fluid">
    <a class="navbar-brand" href="#">Navbar</a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navbarNavAltMarkup">
      <div class="navbar-nav">
        <a class="nav-link active" aria-current="page" href="#">Home</a>
        <a class="nav-link" href="#">Features</a>
        <a class="nav-link" href="#">Pricing</a>
        <a class="nav-link disabled" href="#" tabindex="-1" aria-disabled="true">Disabled</a>
      </div>
    </div>
  </div>
</nav>

    );
}
export default MainNavigation
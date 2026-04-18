# vue-starter

A pre-configured starter kit using [create-vue](https://github.com/vuejs/create-vue/), [ESLint](https://eslint.org/) with [Prettier](https://prettier.io/), and [Vitest](https://vitest.dev/).

## Prerequisites

- Git [Windows](http://www.git-scm.com/book/en/Getting-Started-Installing-Git#Installing-on-Windows), [Mac](http://www.git-scm.com/book/en/Getting-Started-Installing-Git#Installing-on-Mac), [Linux](http://www.git-scm.com/book/en/Getting-Started-Installing-Git#Installing-on-Linux)
- [Node.js](https://nodejs.org/en/) (LTS version recommended)

Verify that Node is installed by running:

```bash
node -v
```

Verify that npm is installed by running:

```bash
npm -v
```

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

## Delivery 3

To launch the application, run the following commands:

```bash
npm install
npm run dev
```

Once running, open http://localhost:5174/ in your browser to view the application.
If open by ip address, the geolocation will not work due to browser security restrictions.

### Basic Application Usage

#### Accessing the application

Log in or create an account to access the aplication.

<p>
    <img src="./docs/images/login.png" alt="Login form" width="300">
</p>

#### Searching for restaurants with the Home page search bar

Enter a restaurant name into the search bar.
You can navigate through the suggestions using the **arrow keys** and select a restaurant by pressing **Enter**.

<p>
<img src="./docs/images/searchBar.png" alt="Search Bar Preview" width="300">
</p>

#### Searching for users or restaurants with the navbar search bar

Enter a user name or restaurant name into the search bar.
You can navigate through the suggestions using the **arrow keys** and select a restaurant by pressing **Enter**.

Users are identified by the <img src="./docs/images/user_icon.png" alt="user icon" width="50"> icon and restaurants by the <img src="./docs/images/restaurant_icon.png" alt="restaurant icon" width="50" > icon in the suggestions.

#### Using the autocomplete feature

To use the autocomplete feature, start typing in the search bar and the first suggestion will be autocompleted in the search bar. Tap on `Tab` on your keyboard to accept the autocompletion. Press `enter` to navigate to the restaurant or user.

<p>
<img src="./docs/images/autocomplete.png" alt="Autocomplete Preview" width="200">
</p>

#### Filtering by price or meal type

You can filter restaurants by price or meal type using the filters located at the top of the `home` page.

<p>
<img src="./docs/images/searchFilter.png" alt="Filters Preview" width="500">
</p>

#### Map View

Click on the `List / Map` toggle to view the map of the filtered restaurants.

#### Adding a visit to a restaurant

On the Home page, or the Restaurant page, click on the <img src="./docs/images/add_visit_icon.png"> icon to add a visit and leave a comment.

You can also click the `Leave a review!` button on the restaurant page.

#### Accessing the Restaurant Page

To go to a restaurant's page, you can search for a restaurant in the search bar or click on one on the home page.

On the restaurant's page, you will see the map. You can get directions from your current location by clicking on **Get directions**.

#### Managing favorite lists

On the user profile page, click on the `Favorites` button on the upper-left corner to create, modify or delete a list, or select a list to see its restaurants.

To add or remove a restaurant on a favorite list, go the the restaurant page and click the <img src="./docs/images/add_favorite_icon.png"> icon and select or unselect the list(s).

#### Accessing the user profile page

To go to the current user's profile page, click on the profile image in the navigation bar and select `user profile`.

<p>
<img src="./docs/images/userMenu.png" alt="User Menu Preview" width="200">
</p>

#### Use Gravatar profile picture

To fetch the profile picture from a Gravatar profile, click on tha profile image in the navigation bar and select `Connect Gravatar Profile`

<p>
<img src="./docs/images/gravatar.png" alt="Connect to Gravatar" width="200">
</p>

Enter an email address corresponding to a valid Gravatar profile.

#### Accessing follower and following lists

To access the list of followers or following of a user, go to user profile page and click on the `Follower List` button.
From there, you can see the list of followers and following, and click on any user to go to their profile page.
You must switch between the two tabs to see the list of followers or following.

<p>
<img src="./docs/images/FollowerMenu.png" alt="Follower Preview" width="200">
</p>

You can follow or unfollow a user by clicking on the `Follow` or `Unfollow` next to the user's name.

To follow a new user, go to the search bar and search for the user you want to follow.
On their user profile page, you can click on the `Follow` button to follow the user.

<p>
<img src="./docs/images/autocomplete.png" alt="Autocomplete Preview" width="200">
</p>

### Frameworks and Libraries Used

- **axios**: 1.13.4
- **js-cookie**: 3.0.5
- **leaflet**: 1.9.4
- **leaflet-routing-machine**: 3.2.12
- **lucide-vue-next**: 0.563.0
- **daisyui**: 5.5.14
- **tailwindcss**: 4.1.18
- **md5**: 2.3.0

### Unit Tests

To launch all the unit tests, run:

```bash
npm run test:unit
```

## Note

### Pagination

An additional feature we have implemented is pagination. Pagination is available on the Home page and in the user lists. The button to view more items is located at the end of the container holding the paginated items (at the bottom of the restaurants section on the Home page and after the user lists). When the button to view more items is clicked, we fetch data from the API until a certain number of items matching the filters have been added, to avoid a situation where clicking "View More" does not display any new items that match the filter.

<!-- DEV TINDER API -->
<!-- auth routrt -->
POST/Signup
POST/Login
POST/Logout

<!-- profile router -->
GET/Profile/view
PATCH/Profile/edit
PATCH/Profile/password

<!-- connection request  -->
POST/request/send/interested/:userId
POST/request/send/ignored/:userId

POST/request/review/accepted/:requestId
POST/request/review/rejected/:requestId


GET/Connections
GET/requests/recived
GET/feed -Get you the profile of other users on platform.

status: ignore,interested, accepeted,rejected
# StreamScape – Project Notes

## Current Features
- MERN stack app
- Auth (JWT)
- Movies list
- Watchlist
- Movie detail page
- User reviews (1 per user)
- Average rating aggregation

## Backend APIs
- GET /api/movies
- POST /api/auth/register
- POST /api/auth/login
- GET /api/users/me
- POST /api/users/watchlist/:movieId
- DELETE /api/users/watchlist/:movieId
- GET /api/reviews/:movieId
- POST /api/reviews/:movieId
- GET /api/reviews/stats/:movieId

## Next Planned Features
- Add more movies (bulk import)
- Deployment (Render + Vercel)
- TMDB integration (optional)

## Notes
- MongoDB Atlas cluster used
- Local dev ports: frontend 3000, backend 5000

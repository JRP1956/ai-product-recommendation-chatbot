# AI Product Recommendation Chatbot - MVP

An intelligent chatbot that recommends products based on user queries using OpenAI API.

## Features

- Natural language product search and recommendations
- Real-time chat interface with conversation history
- Context-aware AI responses using OpenAI GPT-3.5-turbo
- Product catalog loaded from CSV file
- Responsive design with Tailwind CSS
- Session management for conversation continuity

## Technology Stack

### Backend
- Node.js & Express.js
- OpenAI API integration
- CSV file parsing for product data
- In-memory session storage (MVP)

### Frontend
- React 18+ with functional components
- Tailwind CSS for styling
- Axios for API communication
- Responsive chat interface

## Setup Instructions

### Prerequisites
- Node.js 16+ installed
- OpenAI API key (get one at https://platform.openai.com/)

### Backend Setup

1. Navigate to backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create environment file:
   ```bash
   cp .env.example .env
   ```

4. Add your OpenAI API key to `.env`:
   ```
   OPENAI_API_KEY=your_api_key_here
   PORT=5000
   ```

5. Start the backend server:
   ```bash
   npm run dev
   ```

   The server will start on http://localhost:5000

### Frontend Setup

1. Navigate to frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

   The app will open at http://localhost:3000

## Usage Guide

1. **Start Conversation**: The AI will greet you when you first open the app
2. **Ask Questions**: Type questions like:
   - "I need a good wireless mouse"
   - "Show me products under $50"
   - "What's good for gaming?"
   - "I work from home, what do you recommend?"
3. **Get Recommendations**: The AI will suggest top 3 products with reasons
4. **Continue Conversation**: Ask follow-up questions to refine recommendations
5. **Clear Chat**: Use the "Clear Chat" button to start fresh

## Sample Queries

- "I need headphones for music production"
- "Show me accessories under $30"
- "What's a good gift for a programmer?"
- "I want something portable for my laptop"
- "Best rated electronics in your catalog"

## API Endpoints

### Chat Endpoints
- `POST /api/chat/message` - Send a message and get AI response
- `DELETE /api/chat/session/:sessionId` - Clear conversation history

### Product Endpoints
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get specific product
- `GET /api/health` - Health check

## Product Catalog

The app includes 15 sample products across categories:
- **Electronics**: Mice, keyboards, webcams, chargers, smartwatch
- **Audio**: Earbuds, speakers, headphones
- **Accessories**: Stands, hubs, organizers, screen protectors

## Customization

### Adding Products
Edit `backend/data/products.csv` with your product data:
```csv
product_id,name,category,price,description,features,brand,rating
P016,New Product,Category,29.99,Description here,Feature1|Feature2,Brand,4.5
```

### Modifying AI Behavior
Edit the system prompt in `backend/services/openaiService.js` to change how the AI responds.

## Troubleshooting

### Common Issues

1. **CORS Error**:
   - Ensure backend server is running on port 5000
   - Check that CORS is enabled in `server.js`

2. **OpenAI API Error**:
   - Verify your API key is correct in `.env`
   - Ensure your OpenAI account has credits
   - Check API key permissions

3. **Products Not Loading**:
   - Verify `products.csv` file exists in `backend/data/`
   - Check CSV format matches expected structure
   - Look at server console for error messages

4. **Port Already in Use**:
   ```bash
   # Kill process using port 5000
   lsof -ti:5000 | xargs kill
   ```
   Or change the PORT in `.env` file

5. **Frontend Can't Connect to Backend**:
   - Ensure backend is running on http://localhost:5000
   - Check proxy setting in `frontend/package.json`

### Development Tips

- Use browser DevTools Network tab to debug API calls
- Check browser console for frontend errors
- Monitor backend console for server-side issues
- Test API endpoints directly with tools like Postman

## Cost Estimation

- **OpenAI API**: ~$0.002 per conversation (GPT-3.5-turbo)
- **Hosting**: Free tier available (Railway + Vercel)
- **Estimated monthly cost for 1000 users**: $10-20

## Next Steps for Production

1. **Database Integration**: Replace in-memory storage with MongoDB/PostgreSQL
2. **User Authentication**: Add login/signup functionality
3. **Product Management**: Admin panel for managing products
4. **Image Support**: Add product images and visual recommendations
5. **Analytics**: Track user interactions and popular products
6. **Caching**: Implement Redis for session storage
7. **Testing**: Add unit and integration tests
8. **Monitoring**: Add error tracking and performance monitoring

## License

MIT License - feel free to use this project as a starting point for your own applications.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

For questions or support, please open an issue in the repository.
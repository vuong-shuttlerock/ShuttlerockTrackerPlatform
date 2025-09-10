import { combineReducers } from 'redux';
import reducer from './logs/reducer';

const rootReducer = combineReducers({
  logs: reducer,  // <-- key: logs -> useAppSelector(state => state.logs.data);
  // ... other reducers
});

export default rootReducer;

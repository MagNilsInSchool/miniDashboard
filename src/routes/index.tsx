import { Route, Routes } from 'react-router-dom';
import LandingPage from '../pages/LandingPage';
import TaskPage from '../pages/TaskPage';

const RoutesComponent: React.FC = () => {
    return (
        <Routes>
            <Route path='/' element={<LandingPage />} />
            <Route path='/addtask' element={<TaskPage />} />
        </Routes>
    );
};
export default RoutesComponent;

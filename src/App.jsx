import './App.css'
import Title from './Title/Title'
import Paragraph from './Paragraph/Paragraph'
import Button from './Button/Button';

function App() {
    const text = 'Введите название фильма, сериала или мультфильма для поиска и добавления в избранное';

    return (
        <>
            <Title title='Поиск' />
            <Paragraph text={text} />
            <Button btnText='Искать' />
        </>
    ) 
}

export default App

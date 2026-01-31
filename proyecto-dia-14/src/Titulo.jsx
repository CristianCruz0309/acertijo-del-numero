import imagen from './imagen.png';

function Titulo() {
    return (
        <div>
            <h1>EL ACERTIJO DE CRIS</h1>
            <hr/>
            <img src={imagen} alt="Logo"/>
        </div>
    )
}

export default Titulo;

import React from "react";

function Juego({ limite }) {
    const [numeroUsuario, setNumeroUsuario] = React.useState("");
    const [numeroMaquina, setNumeroMaquina] = React.useState(Math.floor(Math.random() * limite) + 1);
    const [resultado, setResultado] = React.useState(null);
    const [mensaje, setMensaje] = React.useState("");

    function comprobarNumeroUsuario(e) {
        setNumeroUsuario(Number(e.target.value));
    }

    function comprobarNumeroMaquina() {
            if (!numeroUsuario) return;

            if (numeroUsuario === numeroMaquina) {
            setResultado("acierto");
            setMensaje("🎉 ¡Adivinaste!");
            } else {
                setResultado("error");
                setMensaje(`❌ Fallaste, era ${numeroMaquina}`);
            }

        setNumeroMaquina(Math.floor(Math.random() * limite) + 1);

        // limpiar animación para que se repita
        setTimeout(() => {
            setResultado(null);
            setMensaje("");
            setNumeroUsuario("");
        }, 1500);
    }

    return (
    <div className={`juego ${resultado}`}>
        <p className="instruccion">Elige un número del 1 al {limite}</p>

        <input
            type="number"
            min={1}
            max={limite}
            value={numeroUsuario}
            onChange={comprobarNumeroUsuario}
            placeholder="Ingresa tu número"
            className={`input ${resultado || ""}`}
        />

        <button onClick={comprobarNumeroMaquina}>Adivinar</button>
        {mensaje && <p className="mensaje">{mensaje}</p>}
        </div>
        );
}

export default Juego;


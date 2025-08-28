export default function Home() {
  return (
    <div>
      <div className="grid grid-cols-3 gap-2 m-2">
        <img src="/coral.jpg" alt="Coral1" className="w-full h-auto" />
        <img src="/coral.jpg" alt="Coral2" className="w-full h-auto" />
        <img src="/coral.jpg" alt="Coral3" className="w-full h-auto" />

        <h2 className="m-2" style={{ textAlign: "justify" }}>
          Me hospedei em Manhattan, o coração pulsante da cidade. Acordar e ver os arranha-céus pela janela foi uma experiência única. No primeiro dia, visitei a Times Square à noite — um espetáculo de luzes e telões que parecia saído de um filme. É impossível não se sentir pequeno diante da grandiosidade de tudo aquilo.
        </h2>

        <h2 className="m-2" style={{ textAlign: "justify" }}>
          Durante a viagem, conheci pontos turísticos icônicos: subi ao topo do Empire State Building e tive uma vista deslumbrante da cidade, caminhei pelo Central Park, onde vi artistas de rua, famílias, corredores e até esquilos. Visitei a Estátua da Liberdade e o Memorial do 11 de Setembro, que me emocionou profundamente.
        </h2>

        <h2 className="m-2" style={{ textAlign: "justify" }}>
          A gastronomia também foi um ponto alto: experimentei de tudo, desde o clássico hot dog de rua até restaurantes com culinárias do mundo todo. Um destaque foi a pizza nova-iorquina, com massa fina e crocante, perfeita para comer enquanto se anda pela cidade.
        </h2>

      </div>

      <h1 className="m-2"><img src="coral.jpg" alt="coral" className="w-[400px] h-[250px] p-1" />
      Página Inicial
      </h1>

      <h1 className="m-2" style={{ textAlign: "justify" }}>
        Texto descritivo <br></br><br></br>Viajar para Nova York sempre foi um sonho, e finalmente tive a oportunidade de conhecer essa cidade incrível.
         Desde o momento em que cheguei, fui envolvido pela energia vibrante que toma conta das ruas — uma mistura de culturas, sons, luzes e movimento 
         constante.
      </h1>

    </div>
  );
}
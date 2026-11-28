import Price from "@/Components/Price/Price"


const DoceSimples = ({ preparado }) => {
    return (
        <div className="flex flex-col items-center gap-[40px]">
            {preparado.map((itens) =>
                <Price key={itens.id}>
                    <article className="flex place-items-end gap-[10px]">
                        <p className="font-secundaria text-[26px] text-white">{itens.preco}</p>
                        <p className="font-secundaria text-[14px] text-white">{itens.unidades}</p>
                    </article>
                </Price>
            )}
        </div>
    )
}

export default DoceSimples

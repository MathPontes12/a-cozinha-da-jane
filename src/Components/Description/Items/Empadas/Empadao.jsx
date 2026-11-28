import Price from "@/Components/Price/Price"


const Empadao = ({ opcoes }) => {
    return (
        <div className="grid xl:grid-cols-3 sm:grid-cols-2 grid-cols-1 xl:gap-x-[50px] gap-x-[30px] gap-y-[45px]">
            {opcoes.map((opcao) =>
                <Price key={opcao.id}>
                    <article className="flex flex-col gap-[15px] min-w-[190px]">
                        <h1 className="text-white text-center font-secundaria text-[20px]">{opcao.nome}</h1>

                        {opcao.valores.map((valor, index) =>
                            <div key={`${opcao.id}-${valor.unidades}`} className="flex flex-col gap-[15px]">
                                {index > 0 && <hr className="w-full h-[2px] bg-white border-white" />}
                                <div className="flex place-items-end justify-center gap-[10px]">
                                    <p className="font-secundaria text-[20px] text-white">{valor.preco}</p>
                                    <p className="font-secundaria text-[14px] text-white">{valor.unidades}</p>
                                </div>
                            </div>
                        )}

                        {opcao.observacao &&
                            <p className="font-secundaria text-[12px] text-white text-center">{opcao.observacao}</p>
                        }
                    </article>
                </Price>
            )}
        </div>
    )
}

export default Empadao

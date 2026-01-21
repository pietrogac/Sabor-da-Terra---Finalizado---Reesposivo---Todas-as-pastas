// ============================================
// AGUARDAR A PÁGINA CARREGAR
// ============================================
document.addEventListener("DOMContentLoaded", function() {

    // ============================================
    // 1. ABRIR E FECHAR ABAS
    // ============================================
    
    // Pegar os elementos da página
    const btnFavoritos = document.getElementById("toggleSidebar");
    const abaFavoritos = document.getElementById("favoritesSidebar");
    const btnFecharFavoritos = document.getElementById("closeSidebar");
    
    const btnContatos = document.getElementById("toggleContacts");
    const abaContatos = document.getElementById("contactsSidebar");
    const btnFecharContatos = document.getElementById("closeContactsSidebar");

    // Abrir aba de Favoritos
    if (btnFavoritos) {
        btnFavoritos.onclick = function() {
            // Se está fechada, abre. Se está aberta, fecha
            if (abaFavoritos.classList.contains("open")) {
                abaFavoritos.classList.remove("open");
            } else {
                abaFavoritos.classList.add("open");
            }
            
            // Fechar aba de contatos
            if (abaContatos) {
                abaContatos.classList.remove("open");
            }
        };
    }

    // Fechar aba de Favoritos
    if (btnFecharFavoritos) {
        btnFecharFavoritos.onclick = function() {
            abaFavoritos.classList.remove("open");
        };
    }

    // Abrir aba de Contatos
    if (btnContatos) {
        btnContatos.onclick = function() {
            // Se está fechada, abre. Se está aberta, fecha
            if (abaContatos.classList.contains("open")) {
                abaContatos.classList.remove("open");
            } else {
                abaContatos.classList.add("open");
            }
            
            // Fechar aba de favoritos
            if (abaFavoritos) {
                abaFavoritos.classList.remove("open");
            }
        };
    }

    // Fechar aba de Contatos
    if (btnFecharContatos) {
        btnFecharContatos.onclick = function() {
            abaContatos.classList.remove("open");
        };
    }

    // ============================================
    // 2. FAVORITAR PRODUTOS
    // ============================================
    
    const listaFavoritos = document.getElementById("favoritesList");
    const botoesFavorito = document.querySelectorAll(".btn-favorito");

    // Para cada botão de coração
    botoesFavorito.forEach(function(botao) {
        botao.onclick = function() {
            
            const produto = this.closest(".card-produto");
            const icone = this.querySelector('i');
            
            // Verificar se já está favoritado
            if (this.classList.contains('ativo')) {
                // DESFAVORITAR
                this.classList.remove('ativo');
                icone.classList.remove('fas');
                icone.classList.add('far');
                removerFavorito(produto);
            } else {
                // FAVORITAR
                this.classList.add('ativo');
                icone.classList.remove('far');
                icone.classList.add('fas');
                adicionarFavorito(produto);
            }
        };
    });

    // Adicionar produto aos favoritos
    function adicionarFavorito(produto) {
        const nome = produto.querySelector('h3').textContent;
        const preco = produto.querySelector('.preco-promocional').textContent;
        const imagem = produto.querySelector('img').src;

        // Criar novo item
        const novoItem = document.createElement("li");
        novoItem.classList.add("favorite-item");
        novoItem.innerHTML = `
            <i class="fas fa-heart remove-btn"></i>
            <div class="item-img-container">
                <img src="${imagem}" alt="${nome}">
            </div>
            <div class="item-info">
                <span class="item-name">${nome}</span>
                <span class="item-price">${preco}</span>
            </div>
        `;

        // Quando clicar no coração da lista
        novoItem.querySelector(".remove-btn").onclick = function() {
            novoItem.remove();
            
            // Desfavoritar o produto original
            const cards = document.querySelectorAll('.card-produto');
            cards.forEach(function(card) {
                if (card.querySelector('h3').textContent === nome) {
                    const btn = card.querySelector('.btn-favorito');
                    btn.classList.remove('ativo');
                    btn.querySelector('i').classList.remove('fas');
                    btn.querySelector('i').classList.add('far');
                }
            });
            
            fecharSeVazio();
        };

        listaFavoritos.appendChild(novoItem);
        abaFavoritos.classList.add("open");
    }

    // Remover produto dos favoritos
    function removerFavorito(produto) {
        const nome = produto.querySelector('h3').textContent;
        const itens = listaFavoritos.querySelectorAll('.favorite-item');
        
        itens.forEach(function(item) {
            if (item.querySelector('.item-name').textContent === nome) {
                item.remove();
            }
        });
        
        fecharSeVazio();
    }

    // Fechar aba se não tiver favoritos
    function fecharSeVazio() {
        if (listaFavoritos) {
            const itens = listaFavoritos.querySelectorAll('.favorite-item');
            
            if (itens.length === 0) {
                setTimeout(function() {
                    abaFavoritos.classList.remove('open');
                }, 300);
            }
        }
    }

    // ============================================
    // 3. CARROSSEL DE PRODUTOS
    // ============================================
    
    // Criar carrossel para cada categoria
    criarCarrossel("Geleias");
    criarCarrossel("Queijos");
    criarCarrossel("Frutas");

    function criarCarrossel(categoria) {
        const track = document.getElementById(`track${categoria}`);
        const btnAnterior = document.getElementById(`btnPrev${categoria}`);
        const btnProximo = document.getElementById(`btnNext${categoria}`);
        
        if (!track || !btnAnterior || !btnProximo) {
            return;
        }

        let posicao = 0;

        // Botão para ir para frente
        btnProximo.onclick = function() {
            const larguraContainer = track.parentElement.offsetWidth;
            const larguraTotal = track.scrollWidth;
            const card = track.querySelector(".card-produto");
            
            if (!card) return;
            
            const larguraCard = card.offsetWidth + 20;

            // Verificar se pode avançar
            if (posicao + larguraContainer < larguraTotal) {
                posicao = posicao + larguraCard;
                track.style.transform = `translateX(-${posicao}px)`;
            }
        };

        // Botão para voltar
        btnAnterior.onclick = function() {
            const card = track.querySelector(".card-produto");
            
            if (!card) return;
            
            const larguraCard = card.offsetWidth + 20;

            // Verificar se pode voltar
            if (posicao > 0) {
                posicao = posicao - larguraCard;
                track.style.transform = `translateX(-${posicao}px)`;
            }
        };
    }

    // ============================================
    // 4. PIRÂMIDE (passar mouse)
    // ============================================
    
    const niveis = document.querySelectorAll('.nivel');
    const textoExplicacao = document.getElementById('texto-piramide');

    if (niveis.length > 0 && textoExplicacao) {
        
        niveis.forEach(function(nivel) {
            
            // Quando mouse entra
            nivel.onmouseenter = function() {
                const texto = this.getAttribute('data-texto') || "";
                const partes = texto.split(/(?<=🌿|🚀|👩‍🍳)\s*/);
                const titulo = partes[0];
                const resto = partes.slice(1).join("");
                
                const paragrafos = resto.split('. ');
                let html = `<h3>${titulo}</h3>`;
                
                paragrafos.forEach(function(paragrafo) {
                    if (paragrafo.trim()) {
                        html = html + `<p>${paragrafo.trim()}.</p>`;
                    }
                });

                textoExplicacao.innerHTML = html;
                this.style.opacity = "0.8";
            };
            
            // Quando mouse sai
            nivel.onmouseleave = function() {
                textoExplicacao.textContent = "Passe o mouse sobre cada nível para ver o conteúdo.";
                this.style.opacity = "1";
            };
        });
    }

    // ============================================
    // CARRINHO - VALORES FIXOS
    // ============================================
    
    const VALOR_MINIMO = 100.00;
    const TAXA_ENTREGA = 7.00;
    const TAXA_SERVICO = 13.00;

    // Transformar número em dinheiro
    function dinheiro(valor) {
        return `R$ ${valor.toFixed(2).replace('.', ',')}`;
    }

    // ============================================
    // PÁGINA 1: CARRINHO
    // ============================================

    const linhasProduto = document.querySelectorAll('.linha-produto');
    
    if (linhasProduto.length > 0) {
        
        // Calcular preço de um produto
        function calcularPreco(produto) {
            const quantidade = parseInt(produto.querySelector('.valor-quantidade').textContent);
            const precoNormal = parseFloat(produto.getAttribute('data-preco-unitario'));
            const precoPromocao = parseFloat(produto.getAttribute('data-preco-promocional'));
            const quantidadePromocao = parseInt(produto.getAttribute('data-quantidade-promocao'));
            
            // Verificar se tem desconto
            if (quantidade >= quantidadePromocao) {
                return quantidade * precoPromocao;
            } else {
                return quantidade * precoNormal;
            }
        }
        
        // Atualizar valores do carrinho
        function atualizar() {
            let subtotal = 0;
            const produtos = document.querySelectorAll('.linha-produto');
            
            // Somar produtos marcados
            produtos.forEach(function(produto) {
                const checkbox = produto.querySelector('.checkbox-produto');
                
                if (checkbox.checked) {
                    const preco = calcularPreco(produto);
                    subtotal = subtotal + preco;
                    produto.querySelector('.coluna-total').textContent = dinheiro(preco);
                }
            });
            
            const total = subtotal + TAXA_ENTREGA + TAXA_SERVICO;
            
            document.querySelector('.valor-subtotal').textContent = dinheiro(subtotal);
            document.querySelector('.valor-total').textContent = dinheiro(total);
            
            localStorage.setItem('subtotal', subtotal);
            localStorage.setItem('total', total);
            
            atualizarBarra(subtotal);
        }
        
        // Atualizar barra de progresso
        function atualizarBarra(subtotal) {
            const barra = document.querySelector('.preenchimento-barra');
            const texto = document.querySelector('.texto-status-minimo');
            
            let porcentagem = (subtotal / VALOR_MINIMO) * 100;
            
            if (porcentagem > 100) {
                porcentagem = 100;
            }
            
            barra.style.width = `${porcentagem}%`;
            
            if (subtotal >= VALOR_MINIMO) {
                texto.textContent = 'Valor mínimo atingido!';
            } else {
                const falta = VALOR_MINIMO - subtotal;
                texto.textContent = `Faltam ${dinheiro(falta)} para o valor mínimo`;
            }
        }
        
        // Botões de aumentar
        const botoesAumentar = document.querySelectorAll('.btn-aumentar');
        botoesAumentar.forEach(function(botao) {
            botao.onclick = function() {
                const produto = this.closest('.linha-produto');
                const valorSpan = produto.querySelector('.valor-quantidade');
                const quantidade = parseInt(valorSpan.textContent);
                
                valorSpan.textContent = quantidade + 1;
                atualizar();
            };
        });
        
        // Botões de diminuir
        const botoesDiminuir = document.querySelectorAll('.btn-diminuir');
        botoesDiminuir.forEach(function(botao) {
            botao.onclick = function() {
                const produto = this.closest('.linha-produto');
                const valorSpan = produto.querySelector('.valor-quantidade');
                const quantidade = parseInt(valorSpan.textContent);
                
                if (quantidade > 1) {
                    valorSpan.textContent = quantidade - 1;
                    atualizar();
                }
            };
        });
        
        // Checkboxes
        const checkboxes = document.querySelectorAll('.checkbox-produto');
        checkboxes.forEach(function(checkbox) {
            checkbox.onchange = function() {
                atualizar();
            };
        });
        
        // Botão desselecionar
        const botaoExcluir = document.querySelector('.botao-excluir');
        if (botaoExcluir) {
            botaoExcluir.onclick = function() {
                const produtos = document.querySelectorAll('.linha-produto');
                
                produtos.forEach(function(produto) {
                    const checkbox = produto.querySelector('.checkbox-produto');
                    if (checkbox.checked) {
                        checkbox.checked = false;
                    }
                });
                
                atualizar();
            };
        }
        
        // Botão continuar
        const botaoContinuar = document.querySelector('.botao-continuar');
        if (botaoContinuar) {
            botaoContinuar.onclick = function() {
                let subtotal = parseFloat(localStorage.getItem('subtotal'));
                
                if (!subtotal) {
                    subtotal = 0;
                }
                
                if (subtotal < VALOR_MINIMO) {
                    alert('Valor mínimo não atingido!');
                    return;
                }
                
                window.location.href = 'C2_carrinho.html';
            };
        }
        
        atualizar();
    }

    // ============================================
    // PÁGINA 2: DADOS PESSOAIS
    // ============================================

    const inputPrimeiroNome = document.getElementById('primeiroNome');
    
    if (inputPrimeiroNome) {
        
        let subtotal = parseFloat(localStorage.getItem('subtotal'));
        let total = parseFloat(localStorage.getItem('total'));
        
        if (!subtotal) subtotal = 0;
        if (!total) total = 0;
        
        document.querySelector('.valor-subtotal').textContent = dinheiro(subtotal);
        document.querySelector('.valor-total').textContent = dinheiro(total);
        
        // Máscara CPF
        const inputCPF = document.getElementById('cpf');
        inputCPF.oninput = function() {
            let valor = this.value.replace(/\D/g, '');
            valor = valor.replace(/(\d{3})(\d)/, '$1.$2');
            valor = valor.replace(/(\d{3})(\d)/, '$1.$2');
            valor = valor.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
            this.value = valor;
        };
        
        // Máscara Telefone
        const inputTelefone = document.getElementById('telefone');
        inputTelefone.oninput = function() {
            let valor = this.value.replace(/\D/g, '');
            valor = valor.replace(/(\d{2})(\d)/, '($1) $2');
            valor = valor.replace(/(\d{5})(\d)/, '$1-$2');
            this.value = valor;
        };
        
        // Botão continuar
        const botaoContinuar = document.querySelector('.botao-continuar');
        botaoContinuar.onclick = function() {
            const nome = document.getElementById('primeiroNome').value;
            const sobrenome = document.getElementById('ultimoNome').value;
            const cpf = document.getElementById('cpf').value;
            const telefone = document.getElementById('telefone').value;
            
            if (!nome || !sobrenome || !cpf || !telefone) {
                alert('Preencha todos os campos!');
                return;
            }
            
            localStorage.setItem('primeiroNome', nome);
            localStorage.setItem('ultimoNome', sobrenome);
            localStorage.setItem('cpf', cpf);
            localStorage.setItem('telefone', telefone);
            
            window.location.href = 'C3_carrinho.html';
        };
    }

    // ============================================
    // PÁGINA 3: ENTREGA
    // ============================================

    const inputCEP = document.getElementById('cep');
    
    if (inputCEP) {
        
        let subtotal = parseFloat(localStorage.getItem('subtotal'));
        let total = parseFloat(localStorage.getItem('total'));
        
        if (!subtotal) subtotal = 0;
        if (!total) total = 0;
        
        document.querySelector('.valor-subtotal').textContent = dinheiro(subtotal);
        document.querySelector('.valor-total').textContent = dinheiro(total);
        
        document.getElementById('displayPrimeiroNome').textContent = localStorage.getItem('primeiroNome') || '-';
        document.getElementById('displayUltimoNome').textContent = localStorage.getItem('ultimoNome') || '-';
        document.getElementById('displayCPF').textContent = localStorage.getItem('cpf') || '-';
        document.getElementById('displayTelefone').textContent = localStorage.getItem('telefone') || '-';
        
        // Máscara CEP
        inputCEP.oninput = function() {
            let valor = this.value.replace(/\D/g, '');
            valor = valor.replace(/(\d{5})(\d)/, '$1-$2');
            this.value = valor;
        };
        
        // Botão continuar
        const botaoContinuar = document.querySelector('.botao-continuar');
        botaoContinuar.onclick = function() {
            const cep = document.getElementById('cep').value;
            const rua = document.getElementById('rua').value;
            const bairro = document.getElementById('bairro').value;
            const numero = document.getElementById('numero').value;
            const destinatario = document.getElementById('destinatario').value;
            const complemento = document.getElementById('complemento').value;
            
            if (!cep || !rua || !bairro || !numero || !destinatario) {
                alert('Preencha todos os campos obrigatórios!');
                return;
            }
            
            localStorage.setItem('cep', cep);
            localStorage.setItem('rua', rua);
            localStorage.setItem('bairro', bairro);
            localStorage.setItem('numero', numero);
            localStorage.setItem('destinatario', destinatario);
            localStorage.setItem('complemento', complemento);
            
            window.location.href = 'C4_carrinho.html';
        };
    }

    // ============================================
    // PÁGINA 4: PAGAMENTO
    // ============================================

    const btnFinalizar = document.getElementById('btnFinalizar');
    
    if (btnFinalizar) {
        
        let subtotal = parseFloat(localStorage.getItem('subtotal'));
        let total = parseFloat(localStorage.getItem('total'));
        
        if (!subtotal) subtotal = 0;
        if (!total) total = 0;
        
        document.querySelector('.valor-subtotal').textContent = dinheiro(subtotal);
        document.querySelector('.valor-total').textContent = dinheiro(total);
        
        // Mostrar dados pessoais
        document.getElementById('displayPrimeiroNome').textContent = localStorage.getItem('primeiroNome') || '-';
        document.getElementById('displayUltimoNome').textContent = localStorage.getItem('ultimoNome') || '-';
        document.getElementById('displayCPF').textContent = localStorage.getItem('cpf') || '-';
        document.getElementById('displayTelefone').textContent = localStorage.getItem('telefone') || '-';
        
        // Mostrar dados de entrega
        document.getElementById('displayCEP').textContent = localStorage.getItem('cep') || '-';
        document.getElementById('displayRua').textContent = localStorage.getItem('rua') || '-';
        document.getElementById('displayBairro').textContent = localStorage.getItem('bairro') || '-';
        document.getElementById('displayNumero').textContent = localStorage.getItem('numero') || '-';
        document.getElementById('displayComplemento').textContent = localStorage.getItem('complemento') || '-';
        document.getElementById('displayDestinatario').textContent = localStorage.getItem('destinatario') || '-';
    }

    
// ============================================
// CUPOM DE DESCONTO (10%)
// ============================================

const btnAplicarCupom = document.getElementById('btnAplicarCupom');

if (btnAplicarCupom) {
    
    const CUPOM_VALIDO = 'SABOR10';
    const DESCONTO = 10;
    let cupomAplicado = false;

    // Calcular e mostrar valores com desconto
    function atualizarValores() {
        let subtotal = parseFloat(localStorage.getItem('subtotal'));
        if (!subtotal) subtotal = 0;
        
        const taxaEntrega = 7.00;
        const taxaServico = 13.00;
        
        let valorDesconto = 0;
        let total = 0;
        
        // Se tem cupom aplicado
        if (cupomAplicado) {
            valorDesconto = (subtotal * DESCONTO) / 100;
            total = (subtotal - valorDesconto) + taxaEntrega + taxaServico;
        } else {
            total = subtotal + taxaEntrega + taxaServico;
        }
        
        // Mostrar valores na tela
        document.querySelector('.valor-subtotal').textContent = dinheiro(subtotal);
        document.querySelector('.valor-total').textContent = dinheiro(total);
        
        // Adicionar ou remover linha de desconto
        const resumo = document.querySelector('.cartao-resumo');
        let linhaDesconto = resumo.querySelector('.linha-desconto');
        
        if (cupomAplicado) {
            // Criar linha de desconto se não existir
            if (!linhaDesconto) {
                linhaDesconto = document.createElement('div');
                linhaDesconto.classList.add('linha-resumo');
                linhaDesconto.classList.add('linha-desconto');
                
                const linhaEntrega = resumo.querySelector('.linha-resumo');
                resumo.insertBefore(linhaDesconto, linhaEntrega.nextSibling);
            }
            
            linhaDesconto.innerHTML = '<span>Desconto (10%)</span><span class="valor-desconto">- ' + dinheiro(valorDesconto) + '</span>';
        } else {
            // Remover linha se existir
            if (linhaDesconto) {
                linhaDesconto.remove();
            }
        }
    }
    
    // Botão aplicar cupom
    btnAplicarCupom.onclick = function() {
        const inputCupom = document.getElementById('inputCupom');
        const codigo = inputCupom.value.trim().toUpperCase();
        const mensagem = document.getElementById('mensagemCupom');
        const cupomAplicadoDiv = document.getElementById('cupomAplicado');
        
        // Limpar mensagens
        mensagem.className = 'mensagem-cupom';
        mensagem.style.display = 'none';
        
        // Verificar se digitou algo
        if (!codigo) {
            mensagem.textContent = 'Digite um cupom!';
            mensagem.classList.add('erro');
            return;
        }
        
        // Verificar se o cupom é válido
        if (codigo === CUPOM_VALIDO) {
            cupomAplicado = true;
            
            // Mostrar sucesso
            mensagem.textContent = 'Cupom aplicado! Você ganhou 10% de desconto! 🎉';
            mensagem.classList.add('sucesso');
            
            // Mostrar badge
            document.getElementById('nomeCupom').textContent = CUPOM_VALIDO;
            cupomAplicadoDiv.style.display = 'flex';
            
            // Esconder input
            document.querySelector('.input-cupom-container').style.display = 'none';
            
            // Atualizar valores
            atualizarValores();
            
            // Limpar campo
            inputCupom.value = '';
            
        } else {
            // Cupom errado
            mensagem.textContent = 'Cupom inválido! Tente: SABOR10';
            mensagem.classList.add('erro');
        }
    };
    
    // Botão remover cupom
    const btnRemoverCupom = document.getElementById('btnRemoverCupom');
    btnRemoverCupom.onclick = function() {
        cupomAplicado = false;
        
        // Esconder badge
        document.getElementById('cupomAplicado').style.display = 'none';
        
        // Mostrar input
        document.querySelector('.input-cupom-container').style.display = 'flex';
        
        // Limpar mensagem
        const mensagem = document.getElementById('mensagemCupom');
        mensagem.className = 'mensagem-cupom';
        mensagem.style.display = 'none';
        
        // Atualizar valores
        atualizarValores();
    };
    
    // Pressionar Enter para aplicar
    document.getElementById('inputCupom').onkeypress = function(e) {
        if (e.key === 'Enter') {
            btnAplicarCupom.click();
        }
    };
    
    // Iniciar
    atualizarValores();
    }

    // Função dinheiro
    function dinheiro(valor) {
        return 'R$ ' + valor.toFixed(2).replace('.', ',');
    }
});
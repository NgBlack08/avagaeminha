/* QuestLab v2 · PC-PE · Lote 352 · Informática
   Banca e ano por questão. Comentários QuestLab. */

const QUESTOES_PCPE_LOTE352 = [
  {
    "id": "PCPE-59831",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Criptografia e certificação",
    "subassunto": "ICP-Brasil e certificado",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2026,
    "origem": "Item inédito 2026; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 90,
    "probReaparecer": 0.65,
    "enunciado": "A respeito de certificado digital, de criptografia e da infraestrutura de chaves públicas adotada no Brasil, assinale a alternativa correta.",
    "alternativas": [
      "O certificado digital contém a chave privada do titular, publicada de forma acessível para que terceiros possam conferir a autoria dos documentos assinados.",
      "O certificado digital vincula uma identidade a uma chave pública e é emitido por uma Autoridade Certificadora; no Brasil, a ICP-Brasil organiza essa cadeia de confiança, cabendo ao ITI a função de Autoridade Certificadora Raiz.",
      "A assinatura digital é produzida com criptografia simétrica, na qual emissor e destinatário compartilham a mesma chave secreta para assinar e verificar o documento.",
      "A exibição do protocolo HTTPS em um sítio comprova que o conteúdo nele publicado é verdadeiro e que a instituição responsável foi previamente auditada pela Autoridade Certificadora.",
      "No âmbito da ICP-Brasil, o certificado do tipo A1 é armazenado em token ou cartão inteligente, enquanto o do tipo A3 é gravado diretamente no computador do titular."
    ],
    "gabarito": "B",
    "pegadinha": "troca-conceito",
    "palavraChave": "certificado digital, de criptografia e da infraestrutura",
    "cognitivo": {
      "motivo": "O item inverte A1 e A3 e a chave publicada para testar o funcionamento, não o vocabulário.",
      "palavraCritica": "certificado digital, de criptografia e da infraestrutura"
    },
    "comentario": {
      "resolucao": "B. O certificado liga uma identidade a uma chave pública e é emitido por autoridade certificadora; na ICP-Brasil, a raiz é o ITI.\n\nAlternativa por alternativa:\nA) Errada: Falsa: o certificado traz a chave pública; a privada permanece em sigilo com o titular.\nB) Certa: Correta: descreve o certificado, a autoridade emissora e o papel do ITI como raiz.\nC) Errada: Falsa: a assinatura digital usa criptografia assimétrica, com par de chaves.\nD) Errada: Falsa: HTTPS protege o canal e identifica o domínio, sem atestar veracidade do conteúdo.\nE) Errada: Falsa: é o contrário, A1 fica no computador e A3 em token ou cartão.",
      "fundamento": "MP 2.200-2/2001 e cadeia de certificação\n\nA MP 2.200-2/2001 instituiu a ICP-Brasil para garantir autenticidade, integridade e validade jurídica de documentos eletrônicos. A autoridade certificadora raiz credencia a cadeia; as autoridades certificadoras emitem certificados que ligam uma identidade a uma chave pública, e as autoridades de registro identificam os titulares. O ITI é a AC Raiz. A chave privada é gerada e mantida sob controle exclusivo do titular e nunca integra o certificado publicado.",
      "macete": "Certificado público, chave privada secreta, raiz no ITI.",
      "erroComum": "Supor que o cadeado do navegador garante conteúdo confiável.",
      "comoBancaPensa": "O item inverte A1 e A3 e a chave publicada para testar o funcionamento, não o vocabulário."
    }
  },
  {
    "id": "PCPE-61776",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Criptografia e certificação",
    "subassunto": "Simétrica, assimétrica e assinatura",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2026,
    "origem": "Item inédito 2026; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 90,
    "probReaparecer": 0.65,
    "enunciado": "A tramitação eletrônica de documentos em um órgão público apoia-se em mecanismos criptográficos que asseguram a origem e a inalterabilidade das peças produzidas.\n\nSobre criptografia, assinatura digital e certificação digital, analise as afirmativas a seguir.\nI. Na criptografia simétrica, a mesma chave é utilizada para cifrar e para decifrar a mensagem, o que exige um canal seguro para sua distribuição prévia entre as partes.\nII. A assinatura digital fundamenta-se na criptografia assimétrica: o signatário cifra o resumo criptográfico do documento com a sua chave privada, e o destinatário confere o resultado utilizando a chave pública correspondente.\nIII. A assinatura digital, por si só, torna o conteúdo do documento ilegível para quem não disponha da chave pública do signatário, garantindo a confidencialidade da peça assinada.\n\nEstá correto o que se afirma em",
    "alternativas": [
      "I, apenas.",
      "III, apenas.",
      "I e II, apenas.",
      "II e III, apenas.",
      "I, II e III."
    ],
    "gabarito": "C",
    "pegadinha": "troca-conceito",
    "palavraChave": "tramitação eletrônica de documentos em um órgão público",
    "cognitivo": {
      "motivo": "A expressão “por si só” e a promessa de ilegibilidade entregam o item falso.",
      "palavraCritica": "tramitação eletrônica de documentos em um órgão público"
    },
    "comentario": {
      "resolucao": "C. I e II descrevem corretamente os dois modelos; III é falso porque assinar não esconde o conteúdo.\n\nAlternativa por alternativa:\nA) Errada: Incompleta: o item II também está certo.\nB) Errada: Errada: o item III é o único falso.\nC) Certa: Correta: estão certos somente os itens I e II.\nD) Errada: Errada: inclui o item III, que atribui sigilo à assinatura.\nE) Errada: Errada: o item III impede considerar tudo correto.",
      "fundamento": "Propriedades da assinatura digital\n\nNa criptografia simétrica a mesma chave cifra e decifra, por isso precisa ser distribuída com segurança. Na assinatura digital calcula-se o resumo (hash) do documento e ele é cifrado com a chave privada do signatário; quem verifica usa a chave pública e compara os resumos. O resultado prova autoria e integridade, mas como a chave pública é divulgada, qualquer pessoa pode verificar e o documento continua legível. Sigilo exige cifrar para o destinatário, com a chave pública dele, ou usar chave simétrica.",
      "macete": "Assinar prova origem; não esconde o texto.",
      "erroComum": "Confundir autenticidade com confidencialidade.",
      "comoBancaPensa": "A expressão “por si só” e a promessa de ilegibilidade entregam o item falso."
    }
  },
  {
    "id": "PCPE-54261",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Criptografia e certificação",
    "subassunto": "Par de chaves para sigilo",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2026,
    "origem": "Item inédito 2026; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 90,
    "probReaparecer": 0.65,
    "enunciado": "Considere que uma organização deseja implementar comunicação segura entre seus servidores, garantindo que apenas o destinatário legítimo consiga decifrar as mensagens trocadas, sem a necessidade de compartilhar previamente uma chave secreta entre as partes.\n\nAssinale a opção que indica corretamente o tipo de criptografia adequado a esse cenário.",
    "alternativas": [
      "Criptografia simétrica, pois utiliza uma única chave compartilhada entre as partes.",
      "Criptografia assimétrica, pois utiliza um par de chaves, sendo uma pública e outra privada.",
      "Função hash, pois permite recuperar o conteúdo original a partir do resultado gerado.",
      "Esteganografia, pois oculta a existência da própria mensagem dentro de outro arquivo.",
      "Compactação de dados, pois reduz o tamanho da mensagem transmitida entre as partes."
    ],
    "gabarito": "B",
    "pegadinha": "troca-conceito",
    "palavraChave": "sem a necessidade de compartilhar previamente uma chave secreta",
    "cognitivo": {
      "motivo": "O enunciado descreve o problema de distribuição de chaves para que o candidato nomeie a solução.",
      "palavraCritica": "sem a necessidade de compartilhar previamente uma chave secreta"
    },
    "comentario": {
      "resolucao": "B. Sem chave secreta previamente compartilhada, usa-se criptografia assimétrica: cifra-se com a chave pública do destinatário e só a privada decifra.\n\nAlternativa por alternativa:\nA) Errada: Errada: a simétrica exige justamente a chave comum compartilhada.\nB) Certa: Correta: o par de chaves resolve a distribuição.\nC) Errada: Errada: função hash não permite recuperar o conteúdo original.\nD) Errada: Errada: esteganografia oculta a mensagem, sem resolver a troca de chaves.\nE) Errada: Errada: compactar reduz tamanho e não protege o conteúdo.",
      "fundamento": "Criptografia de chave pública\n\nA criptografia assimétrica usa duas chaves matematicamente relacionadas. A pública pode ser divulgada livremente; a privada fica apenas com o dono. Uma mensagem cifrada com a pública só é aberta pela privada correspondente, o que garante confidencialidade sem canal prévio para segredo. Como é mais lenta, protocolos como o TLS a usam para autenticar e estabelecer uma chave de sessão simétrica, que protege o volume de dados. Algoritmos comuns: RSA e os baseados em curvas elípticas.",
      "macete": "Cifro com a pública do outro; ele abre com a privada.",
      "erroComum": "Escolher simétrica apenas porque é rápida.",
      "comoBancaPensa": "O enunciado descreve o problema de distribuição de chaves para que o candidato nomeie a solução."
    }
  },
  {
    "id": "PCPE-55554",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Criptografia e certificação",
    "subassunto": "Assinatura digital e não repúdio",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2026,
    "origem": "Item inédito 2026; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 90,
    "probReaparecer": 0.65,
    "enunciado": "Acerca de noções de criptografia, assinatura digital e certificação digital, assinale a alternativa correta.",
    "alternativas": [
      "Na criptografia simétrica, utiliza-se um par de chaves distintas (pública e privada), uma para cifrar e outra para decifrar a informação.",
      "A criptografia assimétrica emprega a mesma chave secreta tanto para cifrar quanto para decifrar a mensagem.",
      "O certificado digital é gerado e emitido pelo próprio usuário, dispensando a atuação de uma autoridade certificadora.",
      "A assinatura digital, baseada em criptografia assimétrica, garante a autenticidade e a integridade de um documento eletrônico, além do não repúdio por parte de quem o assina.",
      "A assinatura digital equivale à assinatura digitalizada, ou seja, à simples imagem de uma assinatura manuscrita inserida no documento."
    ],
    "gabarito": "D",
    "pegadinha": "troca-conceito",
    "palavraChave": "noções de criptografia, assinatura digital e certificação digital",
    "cognitivo": {
      "motivo": "Duas alternativas são a mesma definição invertida, o que ajuda a descartá-las juntas.",
      "palavraCritica": "noções de criptografia, assinatura digital e certificação digital"
    },
    "comentario": {
      "resolucao": "D. A assinatura digital usa criptografia assimétrica e garante autenticidade, integridade e não repúdio.\n\nAlternativa por alternativa:\nA) Errada: Errada: par de chaves é característica da assimétrica.\nB) Errada: Errada: chave única é característica da simétrica.\nC) Errada: Errada: o certificado é emitido por autoridade certificadora.\nD) Certa: Correta: resume as três garantias da assinatura digital.\nE) Errada: Errada: imagem escaneada da assinatura não oferece garantia criptográfica.",
      "fundamento": "Assinatura digital e assinatura digitalizada\n\nA assinatura digital é um valor calculado sobre o documento com a chave privada do signatário; a verificação com a chave pública, constante do certificado, mostra quem assinou e se o conteúdo mudou depois. Como só o titular controla a chave privada, ele tem dificuldade de negar o ato (não repúdio). A assinatura digitalizada é mera figura de uma firma manuscrita, que pode ser copiada para qualquer arquivo e não detecta alterações.",
      "macete": "Digital é cálculo; digitalizada é desenho.",
      "erroComum": "Trocar as definições de simétrica e assimétrica.",
      "comoBancaPensa": "Duas alternativas são a mesma definição invertida, o que ajuda a descartá-las juntas."
    }
  },
  {
    "id": "PCPE-56550",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Criptografia e certificação",
    "subassunto": "Cifragem com chave pública",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2026,
    "origem": "Item inédito 2026; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 90,
    "probReaparecer": 0.65,
    "enunciado": "Ana precisa enviar a Bruno, pela Internet, um documento sigiloso. Para isso, ela cifra o conteúdo utilizando a chave pública de Bruno, previamente divulgada por ele. Ao receber o arquivo, apenas Bruno consegue recuperar o conteúdo original da mensagem.\n\nAssinale a alternativa que apresenta, respectivamente, o tipo de criptografia empregado e a chave utilizada por Bruno para decifrar a mensagem.",
    "alternativas": [
      "Simétrica; a mesma chave usada por Ana.",
      "Assimétrica; a chave privada de Bruno.",
      "Assimétrica; a chave pública de Ana.",
      "Simétrica; a chave privada de Ana.",
      "Assimétrica; a chave pública de Bruno."
    ],
    "gabarito": "B",
    "pegadinha": "troca-conceito",
    "palavraChave": "Ana precisa enviar a Bruno",
    "cognitivo": {
      "motivo": "O caso narrado testa qual das quatro chaves possíveis participa de cada etapa.",
      "palavraCritica": "Ana precisa enviar a Bruno"
    },
    "comentario": {
      "resolucao": "B. Ana cifrou com a chave pública de Bruno; para abrir, ele usa a própria chave privada, em criptografia assimétrica.\n\nAlternativa por alternativa:\nA) Errada: Errada: não há chave comum nesse processo.\nB) Certa: Correta: assimétrica, decifrada com a chave privada de Bruno.\nC) Errada: Errada: a chave pública de Ana serviria para verificar assinatura dela.\nD) Errada: Errada: o esquema não é simétrico nem usa chave privada de outra pessoa.\nE) Errada: Errada: a chave pública cifra para Bruno, mas não decifra o que ela cifrou.",
      "fundamento": "Confidencialidade no modelo assimétrico\n\nPara sigilo, usa-se sempre o par de chaves do destinatário: o remetente cifra com a chave pública dele e somente a chave privada correspondente recupera o texto. Para autoria, o caminho é o inverso e com o par do remetente: ele assina com a própria chave privada e os outros conferem com a sua pública. Ana poderia combinar os dois, assinando e cifrando o documento, para obter sigilo, autenticidade e integridade ao mesmo tempo.",
      "macete": "Sigilo: chaves do destinatário.",
      "erroComum": "Marcar a chave pública de Bruno, que foi usada para cifrar.",
      "comoBancaPensa": "O caso narrado testa qual das quatro chaves possíveis participa de cada etapa."
    }
  },
  {
    "id": "PCPE-54196",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Segurança de redes",
    "subassunto": "VPN e firewall",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2026,
    "origem": "Item inédito 2026; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 90,
    "probReaparecer": 0.65,
    "enunciado": "Uma empresa deseja permitir que seus funcionários acessem remotamente a rede corporativa interna de forma segura, ao mesmo tempo em que mantém o controle sobre quais tipos de tráfego têm permissão para entrar ou sair dessa rede.\n\nAssinale a opção que indica corretamente as tecnologias adequadas para atender, respectivamente, a cada uma das necessidades descritas.",
    "alternativas": [
      "Firewall, para o acesso remoto seguro; e VPN, para o controle do tráfego de rede.",
      "VPN, para o acesso remoto seguro; e firewall, para o controle do tráfego de rede.",
      "DNS, para o acesso remoto seguro; e DHCP, para o controle do tráfego de rede.",
      "Proxy, para o acesso remoto seguro; e antivírus, para o controle do tráfego de rede.",
      "Cookies, para o acesso remoto seguro; e cache, para o controle do tráfego de rede."
    ],
    "gabarito": "B",
    "pegadinha": "troca-conceito",
    "palavraChave": "acessem remotamente a rede corporativa interna",
    "cognitivo": {
      "motivo": "A palavra “respectivamente” é o alvo do distrator invertido.",
      "palavraCritica": "acessem remotamente a rede corporativa interna"
    },
    "comentario": {
      "resolucao": "B. A VPN cria o acesso remoto protegido; o firewall controla o tráfego que pode entrar ou sair.\n\nAlternativa por alternativa:\nA) Errada: Errada: inverte as funções das duas tecnologias.\nB) Certa: Correta: VPN para acesso remoto e firewall para filtragem.\nC) Errada: Errada: DNS resolve nomes e DHCP distribui endereços.\nD) Errada: Errada: proxy intermedeia requisições e antivírus combate códigos maliciosos.\nE) Errada: Errada: cookies e cache são recursos de navegação.",
      "fundamento": "Funções dos mecanismos de rede\n\nA rede privada virtual estabelece um túnel cifrado sobre a internet, com autenticação das pontas, permitindo que o servidor em casa use recursos internos como se estivesse no órgão. O firewall é a barreira que aplica regras de filtragem por endereços, portas, protocolos ou aplicações, permitindo ou bloqueando conexões. As duas medidas se complementam: o túnel protege o caminho, e o filtro limita o que passa por ele. Nenhuma delas substitui antivírus nem controle de identidade.",
      "macete": "VPN conecta com sigilo; firewall decide o que passa.",
      "erroComum": "Ler a ordem das funções ao contrário.",
      "comoBancaPensa": "A palavra “respectivamente” é o alvo do distrator invertido."
    }
  },
  {
    "id": "PCPE-59045",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Segurança de redes",
    "subassunto": "Teletrabalho seguro",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2026,
    "origem": "Item inédito 2026; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 90,
    "probReaparecer": 0.65,
    "enunciado": "Servidores em teletrabalho precisam acessar sistemas internos de um órgão público a partir de conexões domésticas, o que exige mecanismos capazes de proteger o tráfego e de controlar o acesso à rede corporativa. A respeito de VPN e firewall, assinale a alternativa correta.",
    "alternativas": [
      "O firewall analisa o conteúdo dos arquivos armazenados no disco do equipamento e remove os códigos maliciosos identificados, funcionando como camada substitutiva do antivírus.",
      "A VPN dispensa a autenticação do usuário, pois a simples posse do aplicativo cliente instalado no equipamento comprova a legitimidade do acesso à rede corporativa.",
      "A VPN, por cifrar todo o tráfego do usuário, impede a infecção do dispositivo por códigos maliciosos e dispensa a adoção de solução antivírus no equipamento remoto.",
      "O firewall de host instalado na estação de trabalho torna desnecessária qualquer autenticação do usuário para o acesso aos sistemas internos, uma vez que a filtragem por endereço já identifica o responsável pela conexão.",
      "A VPN estabelece um túnel criptografado sobre uma rede pública, preservando a confidencialidade e a integridade do tráfego entre as extremidades, enquanto o firewall filtra o tráfego de rede com base em regras previamente definidas."
    ],
    "gabarito": "E",
    "pegadinha": "troca-conceito",
    "palavraChave": "Servidores em teletrabalho precisam acessar sistemas internos",
    "cognitivo": {
      "motivo": "Quatro opções usam “dispensa” ou “substitui”, sinal típico de generalização falsa.",
      "palavraCritica": "Servidores em teletrabalho precisam acessar sistemas internos"
    },
    "comentario": {
      "resolucao": "E. A alternativa E descreve o túnel criptografado da VPN e a filtragem por regras do firewall.\n\nAlternativa por alternativa:\nA) Errada: Falsa: firewall não examina arquivos em disco nem substitui antivírus.\nB) Errada: Falsa: VPN corporativa exige autenticar o usuário, de preferência com múltiplos fatores.\nC) Errada: Falsa: cifrar o tráfego não impede que um arquivo malicioso infecte o equipamento.\nD) Errada: Falsa: filtrar endereços não identifica a pessoa que opera a estação.\nE) Certa: Correta: descreve adequadamente os dois mecanismos.",
      "fundamento": "Defesa em camadas no acesso remoto\n\nConfidencialidade e integridade no caminho vêm do túnel criptografado; o controle do que entra e sai vem das regras do firewall. Cada camada cobre um risco: autenticação forte identifica o usuário, antivírus trata códigos maliciosos, atualizações fecham falhas e registros permitem auditoria. Quando a alternativa diz que um controle dispensa outro, costuma estar errada, porque segurança se constrói somando barreiras.",
      "macete": "Um controle não dispensa os demais.",
      "erroComum": "Acreditar que VPN é antivírus.",
      "comoBancaPensa": "Quatro opções usam “dispensa” ou “substitui”, sinal típico de generalização falsa."
    }
  },
  {
    "id": "PCPE-61768",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Segurança de redes",
    "subassunto": "Controles de rede local e remota",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2026,
    "origem": "Item inédito 2026; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 90,
    "probReaparecer": 0.65,
    "enunciado": "A equipe de tecnologia da informação de um órgão de segurança pública revisou os controles aplicados à rede local e ao acesso remoto realizado por servidores em deslocamento.\n\nSobre os mecanismos de segurança em redes, analise as afirmativas a seguir.\n\nI. A VPN estabelece um túnel criptografado sobre uma rede pública, de modo que o tráfego trocado entre as pontas permanece protegido quanto à confidencialidade e à integridade.\nII. O firewall de filtragem de pacotes decide o encaminhamento com base em elementos como endereços de origem e de destino, portas e protocolos, e não substitui o antivírus, pois não realiza a análise do conteúdo dos arquivos em busca de códigos maliciosos.\nIII. O filtro de endereços físicos configurado no ponto de acesso oferece proteção equivalente à do padrão WPA3, uma vez que ambos impedem a leitura do tráfego sem fio por terceiros.\n\nEstá correto o que se afirma em",
    "alternativas": [
      "I, apenas.",
      "III, apenas.",
      "II e III, apenas.",
      "I e II, apenas.",
      "I, II e III."
    ],
    "gabarito": "D",
    "pegadinha": "troca-conceito",
    "palavraChave": "controles aplicados à rede local e ao acesso remoto",
    "cognitivo": {
      "motivo": "O item III soa razoável porque junta dois recursos de rede sem fio com efeitos diferentes.",
      "palavraCritica": "controles aplicados à rede local e ao acesso remoto"
    },
    "comentario": {
      "resolucao": "D. I e II estão certos; III é falso porque filtrar endereço MAC não cifra o tráfego sem fio.\n\nAlternativa por alternativa:\nA) Errada: Incompleta: o item II também está certo.\nB) Errada: Errada: o item III, incluído aqui, é falso.\nC) Errada: Errada: inclui o III, que equipara filtro MAC ao WPA3.\nD) Certa: Correta: estão certos apenas os itens I e II.\nE) Errada: Errada: o III impede aceitar todos.",
      "fundamento": "Filtro MAC e WPA3\n\nO endereço MAC viaja sem cifragem nos quadros sem fio e pode ser copiado por quem escuta o canal, que passa a se apresentar como equipamento autorizado. O filtro apenas restringe associação, sem proteger o conteúdo. O WPA3 autentica o acesso com troca de chaves mais resistente a ataques de dicionário (SAE) e cifra os dados. O firewall de pacotes olha cabeçalhos, e a VPN cifra o trajeto sobre a rede pública.",
      "macete": "Filtro MAC não é criptografia.",
      "erroComum": "Tratar restrição de acesso como proteção do conteúdo.",
      "comoBancaPensa": "O item III soa razoável porque junta dois recursos de rede sem fio com efeitos diferentes."
    }
  },
  {
    "id": "PCPE-54144",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Ambientes digitais",
    "subassunto": "Deep web e dark web",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2026,
    "origem": "Item inédito 2026; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 90,
    "probReaparecer": 0.65,
    "enunciado": "No estudo da criminologia digital, é comum a confusão entre os conceitos de deep web e dark web, ambos frequentemente associados, de forma equivocada, exclusivamente a atividades criminosas na internet.\n\nAssinale a opção que diferencia corretamente esses dois conceitos.",
    "alternativas": [
      "Deep web e dark web são termos sinônimos, ambos referindo-se exclusivamente a conteúdo ilegal disponível na internet.",
      "Deep web corresponde a todo o conteúdo da internet não indexado por mecanismos de busca convencionais (como bancos de dados privados, sistemas corporativos e webmails), enquanto a dark web é uma pequena parte da deep web, acessível apenas por meio de softwares específicos, como o Tor, e frequentemente associada a atividades ilícitas.",
      "A dark web é acessível diretamente por navegadores convencionais, como Google Chrome ou Microsoft Edge, sem necessidade de qualquer software ou configuração adicional.",
      "A deep web é destinada exclusivamente a atividades criminosas, ao passo que a dark web reúne apenas conteúdo institucional não indexado por mecanismos de busca.",
      "Não há diferença técnica relevante entre navegar na internet convencional (surface web) e na dark web, havendo apenas diferença quanto ao conteúdo disponibilizado."
    ],
    "gabarito": "B",
    "pegadinha": "troca-conceito",
    "palavraChave": "confusão entre os conceitos de deep web e dark web",
    "cognitivo": {
      "motivo": "A questão pede a diferença e oferece afirmações extremas como “exclusivamente”.",
      "palavraCritica": "confusão entre os conceitos de deep web e dark web"
    },
    "comentario": {
      "resolucao": "B. Deep web é o conteúdo não indexado; dark web é a parte dela que exige programas como o Tor.\n\nAlternativa por alternativa:\nA) Errada: Errada: não são sinônimos nem se limitam a ilícitos.\nB) Certa: Correta: distingue indexação e necessidade de software específico.\nC) Errada: Errada: navegadores comuns não acessam serviços .onion.\nD) Errada: Errada: inverte os conceitos e exagera o caráter criminoso.\nE) Errada: Errada: há diferença técnica de acesso e anonimização.",
      "fundamento": "Camadas da internet\n\nChama-se web de superfície o que os buscadores indexam. Fora dela está a deep web: caixas de e-mail, intranets, sistemas bancários, resultados de consultas em bancos de dados, quase sempre lícitos e protegidos por senha. A dark web é uma pequena porção dessa área, construída sobre redes de anonimização, em que o acesso depende de software próprio. O anonimato atrai mercados ilegais, mas também serve a jornalistas e a pessoas sob censura.",
      "macete": "Não indexado não é sinônimo de ilegal.",
      "erroComum": "Associar deep web a crime.",
      "comoBancaPensa": "A questão pede a diferença e oferece afirmações extremas como “exclusivamente”."
    }
  },
  {
    "id": "PCPE-58984",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Ambientes digitais",
    "subassunto": "Criminologia do ambiente digital",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2026,
    "origem": "Item inédito 2026; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 90,
    "probReaparecer": 0.65,
    "enunciado": "A criminologia digital estuda o comportamento delitivo praticado em ambiente eletrônico, os espaços que favorecem sua ocorrência e as características dos agentes envolvidos. A respeito das camadas de acesso à internet, dos ambientes digitais criminógenos e do perfil do criminoso cibernético, assinale a alternativa correta.",
    "alternativas": [
      "A deep web corresponde ao conjunto de páginas criadas exclusivamente para a prática de ilícitos, sendo, por definição, um ambiente integralmente criminoso e acessível apenas por meio de redes de anonimização.",
      "A dark web é a porção da internet integralmente indexada pelos mecanismos de busca convencionais, circunstância que torna imediato o rastreamento de seus usuários pelos órgãos de persecução penal.",
      "A web de superfície abrange o conteúdo indexado pelos mecanismos de busca convencionais; a deep web reúne páginas legítimas não indexadas, como áreas restritas por autenticação e bases de consulta dinâmica; e a dark web exige software específico de anonimização para acesso, sendo ambiente frequentemente associado a mercados ilícitos.",
      "O perfil do criminoso cibernético é homogêneo, restringindo-se a agentes jovens, de elevado domínio técnico, que atuam isoladamente e sem qualquer finalidade lucrativa.",
      "A teoria das atividades rotineiras é inaplicável ao ambiente digital, uma vez que pressupõe a convergência física entre ofensor e alvo em um mesmo espaço geográfico."
    ],
    "gabarito": "C",
    "pegadinha": "troca-conceito",
    "palavraChave": "comportamento delitivo praticado em ambiente eletrônico",
    "cognitivo": {
      "motivo": "A alternativa certa é a mais longa e precisa, e as erradas usam “por definição”, “integralmente” e “homogêneo”.",
      "palavraCritica": "comportamento delitivo praticado em ambiente eletrônico"
    },
    "comentario": {
      "resolucao": "C. A alternativa C distingue corretamente superfície, deep web e dark web.\n\nAlternativa por alternativa:\nA) Errada: Falsa: a deep web é majoritariamente legítima.\nB) Errada: Falsa: a dark web não é indexada pelos buscadores comuns.\nC) Certa: Correta: descreve as três camadas e o acesso à dark web.\nD) Errada: Falsa: os perfis são variados, com grupos organizados e motivação lucrativa.\nE) Errada: Falsa: a teoria é adaptada ao ciberespaço, onde a convergência pode ser virtual.",
      "fundamento": "Camadas da rede e atividades rotineiras\n\nA criminologia digital aproveita a teoria das atividades rotineiras, de Cohen e Felson, segundo a qual o delito ocorre quando coincidem ofensor motivado, alvo adequado e ausência de guardião capaz. No ambiente eletrônico o encontro se dá em redes e sistemas, mesmo à distância e em tempos diferentes, e o guardião pode ser o antivírus, a moderação ou o administrador. O perfil dos agentes é heterogêneo, indo de oportunistas pouco técnicos a organizações especializadas.",
      "macete": "Três camadas: indexada, não indexada e anonimizada.",
      "erroComum": "Aceitar estereótipo único de criminoso cibernético.",
      "comoBancaPensa": "A alternativa certa é a mais longa e precisa, e as erradas usam “por definição”, “integralmente” e “homogêneo”."
    }
  },
  {
    "id": "PCPE-62153",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Ambientes digitais",
    "subassunto": "Definição de deep web",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2026,
    "origem": "Item inédito 2026; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 90,
    "probReaparecer": 0.65,
    "enunciado": "A respeito das camadas da Internet e dos conceitos de Deep Web e de Dark Web, assinale a alternativa correta.",
    "alternativas": [
      "A Deep Web corresponde ao conjunto de conteúdos não indexados pelos mecanismos de busca convencionais, como páginas protegidas por autenticação e bancos de dados internos, não constituindo, por si só, sinônimo de atividade ilícita.",
      "A Dark Web é a camada mais extensa da Internet em volume de conteúdo, superando a soma da Surface Web com a Deep Web.",
      "O acesso à Dark Web depende exclusivamente da contratação de uma VPN comercial, sendo dispensável o uso de navegadores específicos, como o Tor.",
      "Todo o conteúdo da Deep Web é criptografado por padrão e hospedado em domínios de terminação .onion.",
      "A Surface Web reúne as páginas acessíveis somente mediante credenciais corporativas, ao passo que a Deep Web é formada pelos sítios livremente indexados pelos buscadores."
    ],
    "gabarito": "A",
    "pegadinha": "troca-conceito",
    "palavraChave": "camadas da Internet e dos conceitos de Deep Web",
    "cognitivo": {
      "motivo": "O item repete o mesmo núcleo conceitual com distratores de tamanho, acesso e domínio.",
      "palavraCritica": "camadas da Internet e dos conceitos de Deep Web"
    },
    "comentario": {
      "resolucao": "A. A deep web é o conteúdo não indexado, como áreas com senha e bases internas, e não implica ilicitude.\n\nAlternativa por alternativa:\nA) Certa: Correta: define a deep web sem confundi-la com crime.\nB) Errada: Errada: a dark web é uma fração pequena, não a maior camada.\nC) Errada: Errada: VPN comum não dá acesso a serviços .onion, que exigem Tor ou rede equivalente.\nD) Errada: Errada: a maior parte não usa domínio .onion nem segue um padrão único de cifragem.\nE) Errada: Errada: os conceitos de superfície e deep web foram trocados.",
      "fundamento": "Indexação como critério\n\nO critério que separa superfície e deep web é a indexação por buscadores. Páginas atrás de autenticação, registros gerados sob demanda e conteúdos com bloqueio a robôs ficam fora do índice, sem qualquer irregularidade. A dark web é definida pela rede de anonimização usada para acessá-la. Estimativas de tamanho variam, mas é consenso que a dark web é uma parcela pequena do conteúdo não indexado.",
      "macete": "Critério da deep web: não estar no buscador.",
      "erroComum": "Trocar as definições de superfície e de deep web.",
      "comoBancaPensa": "O item repete o mesmo núcleo conceitual com distratores de tamanho, acesso e domínio."
    }
  },
  {
    "id": "PCPE-55444",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Códigos maliciosos",
    "subassunto": "Vírus e worm",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2026,
    "origem": "Item inédito 2026; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 90,
    "probReaparecer": 0.65,
    "enunciado": "Os códigos maliciosos, popularmente chamados de malwares, apresentam formas distintas de infectar equipamentos e de se espalhar pelas redes de computadores. A respeito das características que diferenciam os vírus dos worms, assinale a alternativa correta.",
    "alternativas": [
      "O worm somente infecta o computador quando o usuário abre um arquivo anexado a uma mensagem de correio eletrônico recebida de remetente desconhecido.",
      "O vírus é capaz de se propagar automaticamente entre os computadores de uma rede local, sem qualquer participação do usuário do equipamento infectado.",
      "O vírus depende de um arquivo ou programa hospedeiro e da execução pelo usuário, ao passo que o worm se propaga sozinho pela rede, sem necessidade de hospedeiro.",
      "O worm é considerado inofensivo, pois, por não alterar os arquivos do sistema, não provoca qualquer impacto sobre o desempenho do equipamento ou da rede.",
      "Os programas antivírus não detectam worms, uma vez que esse tipo de código não é classificado como malicioso pelos fabricantes de soluções de segurança."
    ],
    "gabarito": "C",
    "pegadinha": "troca-conceito",
    "palavraChave": "características que diferenciam os vírus dos worms",
    "cognitivo": {
      "motivo": "A opção B é a certa do worm escrita com o nome do vírus.",
      "palavraCritica": "características que diferenciam os vírus dos worms"
    },
    "comentario": {
      "resolucao": "C. O vírus precisa de hospedeiro e de execução; o worm se copia e se propaga pela rede de forma autônoma.\n\nAlternativa por alternativa:\nA) Errada: Errada: o worm não depende de o usuário abrir anexo.\nB) Errada: Errada: a propagação autônoma é característica do worm.\nC) Certa: Correta: diferença central entre os dois códigos.\nD) Errada: Errada: worms consomem banda e recursos e podem carregar outras cargas.\nE) Errada: Errada: antivírus detectam worms, que são códigos maliciosos.",
      "fundamento": "Classificação de códigos maliciosos\n\nSegundo a cartilha de segurança do CERT.br, vírus é o programa que se insere em outros arquivos e depende da execução do hospedeiro para se ativar e infectar novos alvos. O worm envia cópias de si mesmo de um computador a outro, explorando vulnerabilidades ou falhas de configuração, sem precisar se anexar a arquivos. Por isso o worm se espalha com rapidez e pode saturar a rede, mesmo sem apagar nada.",
      "macete": "Vírus precisa de carona; worm anda sozinho.",
      "erroComum": "Atribuir ao vírus a propagação autônoma.",
      "comoBancaPensa": "A opção B é a certa do worm escrita com o nome do vírus."
    }
  }
];

QUESTOES.push(...QUESTOES_PCPE_LOTE352);

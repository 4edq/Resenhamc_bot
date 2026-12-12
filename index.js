require("dotenv").config()
const {Client:C,GatewayIntentBits:G,ActivityType:A,EmbedBuilder:E,REST:R,Routes:Rt,SlashCommandBuilder:S,PermissionFlagsBits:P,ChannelType:T,ActionRowBuilder:AR,ButtonBuilder:B,ButtonStyle:BS}=require("discord.js")
const c=new C({intents:[G.Guilds]});let m=false;const O=process.env.DONO_ID,W=new Map(),IP=process.env.IP_SERVIDOR||"jogar.resenhamc.com"

const s=(n,d)=>new S().setName(n).setDescription(d),u=(x,n,d,r)=>x.addUserOption(o=>o.setName(n).setDescription(d).setRequired(!!r)),t=(x,n,d,r)=>x.addStringOption(o=>o.setName(n).setDescription(d).setRequired(!!r)),k=(x,n,d,a,b,r)=>x.addIntegerOption(o=>o.setName(n).setDescription(d).setMinValue(a).setMaxValue(b).setRequired(!!r))
const em=(l,a,b)=>new E().setColor(l).setTitle(a).setDescription(b).setTimestamp(),X=(i,x)=>i.reply({content:x,flags:64}),bt=(id,l,e,st)=>new B().setCustomId(id).setLabel(l).setEmoji(e).setStyle(st)
const ia=i=>i.memberPermissions?.has(P.Administrator)||i.user.id===O
const ck=(i,mb,f)=>!mb?"Usuário não encontrado.":mb.id===i.user.id?"Você não pode fazer isso consigo mesmo.":!mb[f]?"Não consigo fazer isso com esse usuário.":null
const ts=x=>Math.floor(x/1000)

const L=[s("off","Ativa o modo manutenção"),s("on","Desativa o modo manutenção"),s("dono","Mostra as informações e o ID do dono do bot"),s("painel","Cria o painel de tickets de atendimento"),s("shop","Cria o painel da loja oficial do servidor"),s("appeal","Cria o painel de revisão de punições (appeal)"),s("punicao","Mostra a tabela de punições"),
s("win","Registra uma vitória").addStringOption(o=>o.setName("jogador").setDescription("Nome do jogador").setRequired(true)).addStringOption(o=>o.setName("modalidade").setDescription("Tipo de vitória").setRequired(true).addChoices({name:"PVP",value:"PVP"},{name:"Torneio",value:"Torneio"})).addStringOption(o=>o.setName("tag").setDescription("Premiação do jogador").setRequired(true).addChoices({name:"Champion",value:"Champion"},{name:"VIP",value:"VIP"},{name:"MVP+",value:"MVP+"},{name:"MVP",value:"MVP"},{name:"Nitro",value:"Nitro"})),
s("ping","Mostra a latência do bot"),s("ip","Mostra o IP do servidor"),s("regras","Mostra as regras"),s("moeda","Cara ou coroa"),
u(s("avatar","Mostra o avatar de alguém"),"usuario","Usuário"),u(s("userinfo","Informações de um usuário"),"usuario","Usuário"),s("serverinfo","Informações do servidor"),
t(u(s("ban","Bane um usuário"),"usuario","Usuário",1),"motivo","Motivo"),
t(u(s("kick","Expulsa um usuário"),"usuario","Usuário",1),"motivo","Motivo"),
t(k(u(s("mute","Silencia um usuário"),"usuario","Usuário",1),"minutos","Duração em minutos",1,40320,1),"motivo","Motivo"),
u(s("unmute","Remove o silêncio de um usuário"),"usuario","Usuário",1),
t(u(s("warn","Dá um aviso a um usuário"),"usuario","Usuário",1),"motivo","Motivo",1),
u(s("warns","Lista os avisos de um usuário"),"usuario","Usuário",1),
k(s("clear","Apaga mensagens do canal"),"quantidade","Quantidade (1-100)",1,100,1),
t(s("say","Faz o bot falar algo"),"texto","Texto",1),
t(t(s("anunciar","Envia um anúncio em embed"),"titulo","Título",1),"texto","Texto",1).addChannelOption(o=>o.setName("canal").setDescription("Canal do anúncio").addChannelTypes(T.GuildText)),
s("lock","Tranca o canal atual"),s("unlock","Destranca o canal atual"),k(s("slowmode","Define o modo lento"),"segundos","Segundos (0 desativa)",0,21600,1),
t(s("enquete","Cria uma enquete"),"pergunta","Pergunta",1)
].map(x=>x.toJSON())

const AD=new Set(["off","on","painel","shop","appeal","win","ban","kick","mute","unmute","warn","warns","clear","say","anunciar","lock","unlock","slowmode","enquete"])
const H={}

H.off=i=>{m=true;return i.reply({embeds:[em("Red","🔴 Modo Manutenção","O bot da ResenhaMC entrou em manutenção!")]})}
H.on=i=>{m=false;return i.reply({embeds:[em("Green","🟢 Sistema Online","Os sistemas da ResenhaMC foram reativados!")]})}
H.dono=i=>i.reply({embeds:[new E().setColor("#00FFFF").setTitle("👑 Informações do Dono").setDescription("Dados oficiais do desenvolvedor do bot:").addFields({name:"Servidor",value:"ResenhaMC",inline:true},{name:"Dono",value:`<@${O}>`,inline:true},{name:"ID do Discord",value:`\`${O}\``}).setTimestamp()],flags:64})
H.painel=i=>i.reply({embeds:[new E().setColor("#8A2BE2").setTitle("🎫 Atendimento ResenhaMC").setDescription("Precisa de ajuda?\n\nClique no botão abaixo para abrir um ticket.\nNossa equipe irá atender você o mais rápido possível!").setFooter({text:"ResenhaMC • Sistema de Atendimento"}).setTimestamp()],components:[new AR().addComponents(bt("abrir_ticket","Abrir Ticket","🎫",BS.Primary))]})
H.shop=i=>i.reply({embeds:[new E().setColor("#FFD700").setTitle("🛒 Loja Oficial • ResenhaMC").setDescription("Adquira ranks exclusivos, vantagens e impulsione sua gameplay em nosso servidor!\n\n💎 **Vantagens disponíveis:**\n• VIP / MVP / MVP+\n• Champion Tags\n• Nitro Boosts\n\nClique no botão abaixo para acessar a loja e realizar suas compras com segurança.").setFooter({text:"ResenhaMC • Loja Oficial"}).setTimestamp()],components:[new AR().addComponents(new B().setLabel("Acessar Loja").setEmoji("🌐").setStyle(BS.Link).setURL(process.env.LOJA_URL||"https://sualoja.com"))]})
H.appeal=i=>i.reply({embeds:[new E().setColor("#FFA500").setTitle("⚖️ Revisão de Punições • Appeal").setDescription("Foi punido injustamente ou quer solicitar uma segunda chance?\n\nClique no botão abaixo para abrir um ticket de revisão de punição (Appeal).\nTenha em mãos provas e argumentos claros.").setFooter({text:"ResenhaMC • Sistema de Appeal"}).setTimestamp()],components:[new AR().addComponents(bt("abrir_appeal","Solicitar Revisão","🛡️",BS.Secondary))]})
H.punicao=i=>i.reply({embeds:[new E().setColor("#FF4444").setTitle("⚖️ Tabela de Punições").setDescription("**ResenhaMC • Regras e Punições Oficiais**").addFields({name:"⚠️ Aviso",value:"Primeira infração leve",inline:true},{name:"🔇 Mute",value:"1 hora",inline:true},{name:"🔇 Mute prolongado",value:"24 horas",inline:true},{name:"⛔ Ban temporário",value:"7 dias",inline:true},{name:"🔨 Ban permanente",value:"Infrações graves",inline:true},{name:"📌 Observação",value:"A equipe pode avaliar a gravidade e reincidência de cada caso."}).setFooter({text:"ResenhaMC • Sistema de Moderação"}).setTimestamp()]})
H.win=i=>{if(m)return X(i,"🔴 O sistema está em manutenção!");const j=i.options.getString("jogador"),md=i.options.getString("modalidade"),tg=i.options.getString("tag")
return i.reply({embeds:[new E().setColor("#FFD700").setTitle("🏆 NOVA VITÓRIA!").setDescription(`Parabéns **${j}** pela conquista!`).addFields({name:"👤 Jogador",value:j,inline:true},{name:"⚔️ Modalidade",value:md,inline:true},{name:"💎 Premiação",value:`**${tg}**`,inline:true}).setThumbnail(i.guild.iconURL()).setFooter({text:"ResenhaMC • Hall da Fama"}).setTimestamp()]})}

H.ping=i=>i.reply(`🏓 Pong! ${c.ws.ping}ms`)
H.ip=i=>i.reply({embeds:[em("#00FF7F","🎮 IP do Servidor",`\`${IP}\``)]})
H.regras=i=>i.reply({embeds:[em("#FF8C00","📜 Regras",["1. Respeite todos os membros","2. Sem spam ou flood","3. Proibido divulgação de outros servidores","4. Sem hacks ou vantagens ilegais","5. Siga as ordens da staff"].join("\n"))]})
H.moeda=i=>i.reply(Math.random()<.5?"🪙 **Cara!**":"🪙 **Coroa!**")
H.avatar=i=>{const x=i.options.getUser("usuario")||i.user;return i.reply({embeds:[new E().setColor("#00BFFF").setTitle(`Avatar de ${x.username}`).setImage(x.displayAvatarURL({size:1024})).setTimestamp()]})}
H.userinfo=i=>{const x=i.options.getUser("usuario")||i.user,mb=i.options.getUser("usuario")?i.options.getMember("usuario"):i.member
return i.reply({embeds:[new E().setColor("#00BFFF").setTitle(`👤 ${x.username}`).setThumbnail(x.displayAvatarURL()).addFields({name:"ID",value:`\`${x.id}\``,inline:true},{name:"Conta criada",value:`<t:${ts(x.createdTimestamp)}:R>`,inline:true},{name:"Entrou no servidor",value:mb?.joinedTimestamp?`<t:${ts(mb.joinedTimestamp)}:R>`:"Desconhecido",inline:true}).setTimestamp()]})}
H.serverinfo=i=>{const g=i.guild;return i.reply({embeds:[new E().setColor("#5865F2").setTitle(`🏰 ${g.name}`).setThumbnail(g.iconURL()).addFields({name:"Dono",value:`<@${g.ownerId}>`,inline:true},{name:"Membros",value:`${g.memberCount}`,inline:true},{name:"Canais",value:`${g.channels.cache.size}`,inline:true},{name:"Cargos",value:`${g.roles.cache.size}`,inline:true},{name:"Criado",value:`<t:${ts(g.createdTimestamp)}:R>`,inline:true}).setTimestamp()]})}

H.ban=async i=>{const mb=i.options.getMember("usuario"),r=i.options.getString("motivo")||"Sem motivo",e=ck(i,mb,"bannable");if(e)return X(i,e)
await mb.ban({reason:`${r} | por ${i.user.username}`});return i.reply({embeds:[em("Red","🔨 Banido",`**${mb.user.username}** foi banido.\n**Motivo:** ${r}`)]})}
H.kick=async i=>{const mb=i.options.getMember("usuario"),r=i.options.getString("motivo")||"Sem motivo",e=ck(i,mb,"kickable");if(e)return X(i,e)
await mb.kick(`${r} | por ${i.user.username}`);return i.reply({embeds:[em("Orange","👢 Expulso",`**${mb.user.username}** foi expulso.\n**Motivo:** ${r}`)]})}
H.mute=async i=>{const mb=i.options.getMember("usuario"),mn=i.options.getInteger("minutos"),r=i.options.getString("motivo")||"Sem motivo",e=ck(i,mb,"moderatable");if(e)return X(i,e)
await mb.timeout(mn*60000,r);return i.reply({embeds:[em("Yellow","🔇 Silenciado",`**${mb.user.username}** ficou mudo por **${mn} min**.\n**Motivo:** ${r}`)]})}
H.unmute=async i=>{const mb=i.options.getMember("usuario"),e=ck(i,mb,"moderatable");if(e)return X(i,e)
await mb.timeout(null);return i.reply({embeds:[em("Green","🔊 Silêncio removido",`**${mb.user.username}** pode falar novamente.`)]})}
H.warn=i=>{const x=i.options.getUser("usuario"),r=i.options.getString("motivo"),q=`${i.guildId}:${x.id}`,a=W.get(q)||[];a.push({r,p:i.user.username,d:Date.now()});W.set(q,a)
return i.reply({embeds:[em("#FFCC00","⚠️ Aviso",`<@${x.id}> recebeu um aviso.\n**Motivo:** ${r}\n**Total de avisos:** ${a.length}`)]})}
H.warns=i=>{const x=i.options.getUser("usuario"),a=W.get(`${i.guildId}:${x.id}`)||[]
return i.reply({embeds:[em("#FFCC00",`📋 Avisos de ${x.username}`,a.length?a.map((v,n)=>`**${n+1}.** ${v.r} — por ${v.p} (<t:${ts(v.d)}:R>)`).join("\n"):"Nenhum aviso registrado.")],flags:64})}
H.clear=async i=>{const n=i.options.getInteger("quantidade");await i.deferReply({flags:64});const d=await i.channel.bulkDelete(n,true);return i.editReply(`🧹 ${d.size} mensagens apagadas.`)}
H.say=async i=>{await i.channel.send({content:i.options.getString("texto"),allowedMentions:{parse:[]}});return X(i,"✅ Mensagem enviada!")}
H.anunciar=async i=>{const ch=i.options.getChannel("canal")||i.channel;await ch.send({embeds:[new E().setColor("#FFD700").setTitle(`📢 ${i.options.getString("titulo")}`).setDescription(i.options.getString("texto")).setFooter({text:"ResenhaMC • Anúncio"}).setTimestamp()]});return X(i,`✅ Anúncio enviado em ${ch}!`)}
H.lock=async i=>{await i.channel.permissionOverwrites.edit(i.guild.roles.everyone,{SendMessages:false});return i.reply("🔒 Canal trancado!")}
H.unlock=async i=>{await i.channel.permissionOverwrites.edit(i.guild.roles.everyone,{SendMessages:null});return i.reply("🔓 Canal destrancado!")}
H.slowmode=async i=>{const q=i.options.getInteger("segundos");await i.channel.setRateLimitPerUser(q);return i.reply(q?`🐌 Modo lento definido para ${q}s.`:"⚡ Modo lento desativado.")}
H.enquete=async i=>{await i.reply({embeds:[em("#5865F2","📊 Enquete",i.options.getString("pergunta")).setFooter({text:`Por ${i.user.username}`})]});const g=await i.fetchReply();await g.react("👍");await g.react("👎")}

const reg=async()=>{await new R({version:"10"}).setToken(process.env.TOKEN).put(Rt.applicationGuildCommands(process.env.CLIENT_ID,process.env.GUILD_ID),{body:L});console.log("Comandos slash registrados com sucesso!")}

c.once("ready",()=>{console.log(`Bot conectado como ${c.user.tag}`);c.user.setPresence({activities:[{name:"ResenhaMC",type:A.Watching}],status:"online"})})

c.on("interactionCreate",async i=>{try{
if(i.isChatInputCommand()){const n=i.commandName;if(AD.has(n)&&!ia(i))return X(i,"Você não tem permissão para isso!");if(H[n])return await H[n](i)}
if(i.isButton()){const id=i.customId
if(id==="abrir_ticket"||id==="abrir_appeal"){if(m)return X(i,"🔴 Estamos em manutenção!")
const g=i.guild,ap=id==="abrir_appeal",tp=`${ap?"appeal":"ticket"}:${i.user.id}`,ex=g.channels.cache.find(x=>x.type===T.GuildText&&x.topic===tp)
if(ex)return X(i,`Você já possui um canal aberto: ${ex}`)
const ow=[{id:g.roles.everyone.id,deny:[P.ViewChannel]},{id:i.user.id,allow:[P.ViewChannel,P.SendMessages,P.ReadMessageHistory]},{id:c.user.id,allow:[P.ViewChannel,P.SendMessages,P.ManageChannels,P.ReadMessageHistory]}]
if(process.env.STAFF_ID)ow.push({id:process.env.STAFF_ID,allow:[P.ViewChannel,P.SendMessages,P.ReadMessageHistory]})
const op={name:`${ap?"appeal":"ticket"}-${i.user.username}`.toLowerCase().replace(/[^a-z0-9-]/g,"-").slice(0,90),type:T.GuildText,topic:tp,permissionOverwrites:ow}
if(process.env.TICKET_CATEGORY_ID)op.parent=process.env.TICKET_CATEGORY_ID
const ch=await g.channels.create(op)
await ch.send({content:`${i.user}`,embeds:[new E().setColor(ap?"#FFA500":"#8A2BE2").setTitle(ap?"⚖️ Solicitação de Appeal":"🎫 Ticket Aberto").setDescription(ap?`Olá ${i.user}!\n\nExplique o motivo da sua punição e envie suas provas.\nAguarde a análise da staff.`:`Olá ${i.user}!\n\nExplique seu problema e aguarde a equipe.\nNão abra vários tickets para o mesmo assunto.`).setFooter({text:"ResenhaMC • Atendimento"}).setTimestamp()],components:[new AR().addComponents(bt("fechar_ticket","Fechar Canal","🔒",BS.Danger))]})
return X(i,`Seu canal foi criado com sucesso: ${ch}`)}
if(id==="fechar_ticket"){const ch=i.channel
if(!ch.topic||(!ch.topic.startsWith("ticket:")&&!ch.topic.startsWith("appeal:")))return X(i,"Este canal não é um ticket ou appeal válido.")
if(i.user.id!==ch.topic.split(":")[1]&&!ia(i))return X(i,"Somente o dono do canal ou um administrador pode fechá-lo.")
await i.reply("🔒 Canal será fechado em 5 segundos!");setTimeout(()=>ch.delete().catch(console.error),5000)}}
}catch(e){console.error(e);const r={content:"❌ Ocorreu um erro ao executar isso.",flags:64};(i.replied||i.deferred?i.followUp(r):i.reply(r)).catch(()=>{})}})

;(async()=>{try{await reg();await c.login(process.env.TOKEN)}catch(e){console.error("Erro ao iniciar:",e)}})()

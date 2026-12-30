# (cena, relogio, fala). palavra/cor marca destaque na legenda: y amarelo, r vermelho, c ciano, g verde
FALAS=[
("rosto","AGORA","Olha o que uma injeção/y faz dentro/c de você."),
("pele","0,1 SEG","Primeiro a agulha fura/r a pele/y e acorda os nervos/r."),
("gordura","0,2 SEG","Passa reto pela gordura/y,"),
("musculo","0,3 SEG","e só para no músculo/r, uns 2 centímetros/y pra dentro."),
("liquido","2 SEG","Aí o líquido/c entra e empurra as fibras pro lado."),
("saida","5 SEG","A agulha sai e deixa um túnel/r fininho."),
("plaquetas","1 MIN","As plaquetas/y correm e tampam/g o buraco."),
("briga","HORAS DEPOIS","Se for vacina, agora vem a briga/r. Suas defesas/c chegam e engolem/g o que entrou."),
("dor","1 DIA","É essa briga que deixa o braço dolorido/r no dia seguinte."),
("ingua","1 A 2 SEMANAS","Depois elas levam a pista até a íngua/y, e seu corpo fabrica anticorpos/c."),
("guarda","MESES DEPOIS","Meses depois, ainda tem célula de guarda/c esperando o invasor/r voltar."),
("fim","E AGORA?","Comenta o que você quer ver por dentro/y agora."),
]
import re
def limpa(s): return re.sub(r'/[yrcg]','',s)

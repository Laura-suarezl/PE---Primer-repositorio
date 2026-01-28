let correos = [ 
	"fabian.serna@upb.edu.co",
	"julian.serna@upb.edu.co",
	"sebas.serna@upb.edu.co",
    "andres.serna@upb.edu.co",
    "sandres.@gmail.com",
    "laura.suarez@gmail.com",

]
correosFiltrados = correos.filter(correo => correo.includes("@upb.edu.co"));

console.log(correosFiltrados);


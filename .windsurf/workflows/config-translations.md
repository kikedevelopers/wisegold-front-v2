---
description: Añadir y/o actualizar archivos de traducciones
auto_execution_mode: 1
---

1. Analiza el componente (archivo abierto), busca textos quemados, por ejemplo: labels, placeholders, titulos, parrafos, etc. Cualquier texto quemado.

2. Una vez detectado el texto crea una nueva clave o anadela a mi archivo dictionary, que se encuentra en la ruta "public/locales/en/dictionary.yaml".

3. Sigue la nomenclatura la llavez de orden superior:

* primero el nombre del modulo/feature, por ejemplo: authentication, broker, customers, etc.. usando common para componentes globales.
* la segunda key debe ser el nombre del componente/pagina sobre la que se aplica la traduccion, por ejemplo, login, customer_list, config_customer_form, etc... para componentes globales usa el nombre del componente.
* la tercera key debe ser la key que contendra la traduccion, por ejemplo: form_btn_singin: Sing In, btn_create_customer: Create Customer, etc... para componentes globales sigue la misma convencion.

4. Una vez anadida las llavez al archivo deberia tener una salida ejemplo: authentication.login.form_btn_singin para poder acceder a la traduccion desde mi componente de React.

5. Usa siempre para las llavez el formato snake_case.

6. Al crear la nueva traduccion verifica que el archivo no tenga errores de tipado o linters.

7. Ahora reemplaza los textos que analizaste en el paso 1 por las llavez que creaste usando el hook useTranslation y la funcion t que puedes desestructurar del hook, la libreria se llama react-i18next.

Ten presente lo siguiente a todo momento:

1. La traduccion debes anadirla a "public/locales/en/dictionary.yaml"

2. Siempre debes anadir al diccionario TODO en INGLES.

3. El idioma INGLES siempre sera el favorito y por el momento unico idioma hasta que te pida especificamente que utilices otro idioma.

4. No debes reemplazar logica ni estilos, unicamente textos "quemados" por traducciones del diccionario.

5. Utiliza PLACEHOLDERS de i18n cuando sea necesario para mantener unicidad en los parrafos, por ejemplo:

* En el diccionario: "Not registered?,<1>Create an account</1>"
* En el componente: 
                        <Trans i18nKey={"authentication.login.form_not_registered"} >
                            <Typography> Not registered?, </Typography>
                            <Link> Create an account </Link>
                        </Trans>
Ejemplo 2:
* En el diccionario: already_registered: Already registered? <1>Sign in to you Wise Gold account</1>
* En el componente:
                     <Trans i18nKey={"already_registered"} >
                        <Stack>
                            Already registered?
                            <Link>Sign in to you Wise Gold account</Link>
                        </Stack>
                     </Trans>


6. Cada "componente" o 'Formulario" es unico entonces por cada uno debes crear una key de segundo nivel. O en caso de que sean componentes del mismo modulo "segunda key) entonces especificar en la key de tercer nivel a que componente pertenece, por ejemplo: authentication.login.form_remembered_btn_singin
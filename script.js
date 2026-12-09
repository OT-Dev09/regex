const nameRegex = /^[a-zA-Z]{3,}$/
const  emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/

const checkName = () => {
    const validated = nameRegex.test(userName.value)
    console.log(validated);

    if(!validated){
        nameError.innerHTML = `invalid Name`
    }else{
        nameError.innerHTML = ``
    }
    
    
}

const checkEmail = () => {
    const emailChecker = emailRegex.test(userEmail.value)
    console.log(emailChecker);

    if(!emailChecker) {
        emailError.innerHTML = `kindly fill in correct email address`
    }else{
        emailError.innerHTML = ""
    }
    
    
}

const login = () => {
    if(!checkName || !checkEmail){
        alert("Kindly fill up Name and Email")
    }else{
        alert("you're good to go")
    }
}

const dummyUsers = ['ade','oba','tope','bolu','ire']

const search = () =>{
    const userInput = 'a'
    const searchRegex = new RegExp(userInput,'gi')
    const searchResult = dummyUsers.filter((item,index)=> searchRegex.test(item))
    console.log(searchResult);
    
}

search()
const login = () => {
    let username = 'admin';
    let password = '1234';
    let inputuser = prompt('Enter username:');
    let inpass = prompt('enter password:');

    if (inputuser === username && inpass === password) {
        alert('Login successful');
    }
    else {
        alert('Login failed');
    }
}
login();
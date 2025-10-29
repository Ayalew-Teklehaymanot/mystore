import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
   schemas: [CUSTOM_ELEMENTS_SCHEMA] ,
  styleUrl: './login.css',
})
export class Login {


  loginObj: any = {
    username:'',
    password: ''
  }

constructor(private router: Router){}

  onLogin(){
    
    if(this.loginObj.username=="admin" && this.loginObj.password=="123"){
       this.router.navigateByUrl('/products')
    }
  else {
    alert("Wrong credential...")
  }

}

}

// import { Component, OnInit } from '@angular/core';
// import { Router } from '@angular/router';
// import { User } from 'src/app/model/user.model';
// import { UserService } from 'src/app/services/user.service';
// import Swal from 'sweetalert2';

// @Component({
//   selector: 'app-login',
//   templateUrl: './login.component.html',
//   styleUrls: ['./login.component.css']
// })
// export class LoginComponent implements OnInit {

//   users: any;

//  constructor(private userService : UserService, private route : Router ) { }

//   ngOnInit(): void {
//   }

//   loginUser(user : User) {

//    this.userService.loginUser(user).subscribe(
//       (loggedUser) => {
//         localStorage.removeItem("currentuser");
//         localStorage.setItem("currentuser", loggedUser.username);
//         console.log(localStorage.getItem("currentuser"))

//         Swal.fire({
//             // position: "top-end",
//             icon: "success",
//             title: "Login Successfull",
//             showConfirmButton: false,
//             timer: 1500
//           });
//         this.route.navigate(['home']);
//       },
//       (error) => {
//         alert("Not Logged In");
//       }
//     );
//   }

// }

//role based

import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { User } from 'src/app/model/user.model';
import { UserService } from 'src/app/services/user.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {

  user: User = new User(); // Login form binding

  constructor(private userService: UserService, private route: Router) { }

  ngOnInit(): void {}

  loginUser() {
    console.log("Login payload:", this.user);

    this.userService.loginUser(this.user).subscribe(
      (loggedUser) => {
        if (!loggedUser || !loggedUser.role) {
          Swal.fire({
            icon: "error",
            title: "Login Failed",
            text: "Invalid username or password",
          });
          return;
        }

        // Save user info in localStorage
        localStorage.setItem("currentUser", JSON.stringify({
          username: loggedUser.username,
          role: loggedUser.role,
          name: loggedUser.name
        }));

        Swal.fire({
          icon: "success",
          title: "Login Successful",
          showConfirmButton: false,
          timer: 1500
        });

        // Role-based navigation
        if (loggedUser.role === 'ADMIN') {
          this.route.navigate(['admin']); // admin dashboard route
        } else if (loggedUser.role === 'USER') {
          this.route.navigate(['home']); // user home/dashboard route
        } else {
          this.route.navigate(['login']); // fallback
        }
      },
      (error) => {
        Swal.fire({
          icon: "error",
          title: "Login Failed",
          text: "Invalid username or password",
        });
      }
    );
  }
}

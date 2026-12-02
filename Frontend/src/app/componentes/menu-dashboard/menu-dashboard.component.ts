import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { PeticionService } from 'src/app/servicios/peticion.service';

declare var Swal:any

@Component({
  selector: 'app-menu-dashboard',
  templateUrl: './menu-dashboard.component.html',
  styleUrls: ['./menu-dashboard.component.css']
})

export class MenuDashboardComponent implements OnInit, OnDestroy{

  constructor (private peticion:PeticionService, private router:Router){}

  ngOnInit(): void {
    this.cargarestado()
    window.addEventListener('avatarUpdated', this.actualizarAvatar)
  }

  ngOnDestroy(): void {
    window.removeEventListener('avatarUpdated', this.actualizarAvatar)
  }

  nombre:String = ""
  rol:String = ""
  _id:string = ""
  imagen:string = ""

  private actualizarAvatar = (event: Event) => {
    this.imagen=(event as CustomEvent).detail
  }

  cargarestado(){
    var post={
      Host:this.peticion.urlHost,
      path:"/usuarios/state",
      payload:{
      }
    }

    this.peticion.Post(post.Host+post.path,post.payload).then((res:any)=>{

      if(res.nombre==""||res.nombre==undefined){
        this.router.navigate(["/login"])
      }
      this.nombre=res.nombre
      this.rol=res.rol
      this._id =res._id
      this.imagen=res.imagen || ""
    })
  }

  getAvatarUrl(): string {
    if(this.imagen) return this.imagen
    if(this.rol=='1') return '../../../assets/images/AvatarAdmin.png'
    if(this.rol=='2') return '../../../assets/images/AvatarUsuario.png'
    return '../../../assets/images/Avatar.png'
  }

  CerrarSession(){
    var post={
      Host:this.peticion.urlHost,
      path:"/usuarios/logout",
      payload:{
      }
    }

    this.peticion.Post(post.Host+post.path,post.payload).then((res:any)=>{
      console.log(res)
      Swal.fire({
        title:"Nos vemos pronto!",
        text:res.mensaje,
        icon:"success"
      });
        this.router.navigate(["/login"])
    })
  }

}

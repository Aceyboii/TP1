import { Component } from '@angular/core';
import { FormsModule} from '@angular/Forms';
interface Todoi{
  id:number;
  task:string;
  state:String;
}

@Component({
  selector: 'app-todo',
  standalone : true,
  imports: [ FormsModule],
  templateUrl: './todo.html',
  styleUrl: './todo.css'
})
export class Todo {
  todos : Todoi[] = [
    { id: 1, task: "Présenter les composants Angular" , state :"done"},
    { id: 2, task: "Présenter les mecanismes de binding", state :"undone" },
    { id: 3, task: "introduction aux directives", state :"undone" }
  ]

text='';
ajout = () =>{
  this.todos.push({id:this.todos.length +1 , task: this.text,state :'undone' });
}

supp = (n : number) =>{
  this.todos=this.todos.filter(todo => todo.id !== n);
}
modif = (todo: Todoi) => {
  const x = prompt("Donner votre nouvelle tâche", todo.task);
  if (x !== null ) {
    todo.task = x;
  }
};

}
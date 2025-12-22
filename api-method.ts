import { DatePipe, NgClass, NgFor } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, ElementRef, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-api-method',
  imports: [FormsModule, NgClass, NgFor, DatePipe],
  templateUrl: './api-method.html',
  styleUrl: './api-method.css',
})
export class ApiMethod {
  text: string = '';
  message: {
    text: string,
    sender: 'me' | 'other',
    createdDate: Date
  }[] = [];
  isMyTurn: boolean = true;
 
 @ViewChild('chatBox') chatBox!:ElementRef
  showmsg = false;
  AfterMessageAdd(){
    if(this.isUserButton()){
      this.scrollToBottom();
    }
    else{
      this.showmsg=true;
    }

  }
  isUserButton():boolean{
  const chatBoxref = this.chatBox.nativeElement;
  return chatBoxref.scrollHeight - chatBoxref.scrollTop - chatBoxref.clientHeight < 50
  }
onScroll(){
 if(this.isUserButton()){
  this.showmsg=false;
 }
}
scrollToBottom(){
 const chatBoxref = this.chatBox.nativeElement;
 chatBoxref.scrollTop=chatBoxref.scrollHeight;
 this.showmsg=false
}
  sendMessage() {
    const msg = this.text.trim();
    if (!msg) {
      return;
    }
    this.message.push({ text: msg, sender: this.isMyTurn ? 'me' : 'other', createdDate: new Date() });
    this.isMyTurn = !this.isMyTurn;

    console.log(msg);

    // this.isMyTurn = !this.isMyTurn;
    this.text = '';
    this.AfterMessageAdd();
    setTimeout(() => {
    this.scrollToBottom();
  });
  }
  onEnter(event: any) {
    if (event.shiftKey) {
      return;
    }
    event.preventDefault();
    this.sendMessage();
      }
    }
  

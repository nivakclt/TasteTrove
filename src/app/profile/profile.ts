import { Component } from '@angular/core';
import { Header } from '../header/header';
import { Footer } from '../footer/footer'; 
import { Sidebar } from '../sidebar/sidebar';

@Component({
  imports: [Header,Footer,Sidebar],
  selector: 'app-profile',
  styleUrl: './profile.css',
  templateUrl: './profile.html',
})
export class Profile {}

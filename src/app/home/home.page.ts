import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonicModule, NavController, AlertController } from '@ionic/angular';
import { ApiService, Mahasiswa } from '../services/api.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule],
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
})
export class HomePage implements OnInit {

  mahasiswaList: Mahasiswa[] = [];

  constructor(
    private api: ApiService,
    private navCtrl: NavController,
    private alertCtrl: AlertController
  ) {}

  ngOnInit() {
    this.loadData();
  }

  ionViewWillEnter() {
    this.loadData();
  }

  loadData() {
    this.api.getMahasiswa().subscribe((res: Mahasiswa[]) => {
      this.mahasiswaList = res;
    });
  }

  addMahasiswa() {
    this.navCtrl.navigateForward('/form');
  }

  editMahasiswa(item: Mahasiswa) {
    this.navCtrl.navigateForward('/form', {
      queryParams: { id: item.id },
    });
  }

  async deleteMahasiswa(item: Mahasiswa) {
    const alert = await this.alertCtrl.create({
      header: 'Konfirmasi',
      message: `Hapus data ${item.nama}?`,
      buttons: [
        { text: 'Batal', role: 'cancel' },
        {
          text: 'Hapus',
          handler: () => {
            this.api.deleteMahasiswa(item.id!).subscribe(() => {
              this.loadData();
            });
          },
        },
      ],
    });

    await alert.present();
  }
}
// import { CommonModule } from '@angular/common';
// import { Component, OnInit } from '@angular/core';
// import { FormsModule } from '@angular/forms';
// import { IonicModule, NavController, AlertController } from '@ionic/angular';
// import { ApiService, Mahasiswa } from '../services/api.service';
// @Component({
// selector: 'app-home',
// standalone: true,
// imports: [CommonModule, FormsModule, IonicModule],
// templateUrl: './home.page.html',
// styleUrls: ['./home.page.scss'],
// })
// export class HomePage implements OnInit {
// mahasiswaList: Mahasiswa[] = [];
// constructor(
// private api: ApiService,
// private navCtrl: NavController,
// private alertCtrl: AlertController
// ) {}
// ngOnInit() {
// this.loadData();
// }
// ionViewWillEnter() {
// this.loadData();
// }
// loadData() {
// this.api.getMahasiswa().subscribe((res: Mahasiswa[]) => {
// this.mahasiswaList = res;
// });
// }
// addMahasiswa() {
// this.navCtrl.navigateForward('/form');
// }
// editMahasiswa(item: Mahasiswa) {
// this.navCtrl.navigateForward('/form', {
// queryParams: { id: item.id },
// });
// }
// async deleteMahasiswa(item: Mahasiswa) {
// const alert = await this.alertCtrl.create({
// header: 'Konfirmasi',
// message: `Hapus data ${item.nama}?`,
// buttons: [
// { text: 'Batal', role: 'cancel' },
// {
// text: 'Hapus',
// handler: () => {
// this.api.deleteMahasiswa(item.id!).subscribe(() => {
// this.loadData();
// });
// },
// },
// ],
// });
// await alert.present();
// }
// }

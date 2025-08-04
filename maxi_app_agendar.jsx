// maxi app


import React, { useState } from 'react';
import {
  IonApp,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonMenu,
  IonList,
  IonItem,
  IonMenuButton,
  IonButtons,
  IonPage,
  IonSelect,
  IonSelectOption,
  IonButton,
  IonToast,
  IonSplitPane,
  IonRouterOutlet
} from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';

const App: React.FC = () => {
  const [medico, setMedico] = useState('');
  const [centro, setCentro] = useState('');
  const [fechaHora, setFechaHora] = useState('');
  const [showToast, setShowToast] = useState(false);

  const handleAgendar = () => {
    if (medico && centro && fechaHora) {
      setShowToast(true);
    }
  };

  return (
    <IonApp>
      <IonReactRouter>
        <IonSplitPane contentId="main">
          <IonMenu contentId="main">
            <IonHeader>
              <IonToolbar color="primary">
                <IonTitle>Maxi</IonTitle>
              </IonToolbar>
            </IonHeader>
            <IonContent>
              <IonList>
                <IonItem button>Agendar Cita</IonItem>
                <IonItem button>Reprogramar Cita</IonItem>
                <IonItem button>Cancelar Cita</IonItem>
              </IonList>
            </IonContent>
          </IonMenu>

          <IonPage id="main">
            <IonHeader>
              <IonToolbar color="primary">
                <IonButtons slot="start">
                  <IonMenuButton></IonMenuButton>
                </IonButtons>
                <IonTitle>Agendar Cita</IonTitle>
              </IonToolbar>
            </IonHeader>

            <IonContent className="ion-padding">
              <IonSelect
                label="Médico"
                placeholder="Selecciona un médico"
                value={medico}
                onIonChange={e => setMedico(e.detail.value)}
              >
                <IonSelectOption value="Dr. Pérez">Dr. Pérez</IonSelectOption>
                <IonSelectOption value="Dra. Gómez">Dra. Gómez</IonSelectOption>
                <IonSelectOption value="Dr. Ramírez">Dr. Ramírez</IonSelectOption>
              </IonSelect>

              <IonSelect
                label="Centro Médico"
                placeholder="Selecciona centro médico"
                value={centro}
                onIonChange={e => setCentro(e.detail.value)}
              >
                <IonSelectOption value="Centro Norte">Centro Norte</IonSelectOption>
                <IonSelectOption value="Centro Sur">Centro Sur</IonSelectOption>
              </IonSelect>

              <IonSelect
                label="Fecha y Hora"
                placeholder="Selecciona fecha y hora"
                value={fechaHora}
                onIonChange={e => setFechaHora(e.detail.value)}
              >
                <IonSelectOption value="2025-08-05 09:00">05 ago - 9:00 a.m.</IonSelectOption>
                <IonSelectOption value="2025-08-05 11:30">05 ago - 11:30 a.m.</IonSelectOption>
                <IonSelectOption value="2025-08-06 14:00">06 ago - 2:00 p.m.</IonSelectOption>
              </IonSelect>

              <IonButton expand="block" onClick={handleAgendar} className="ion-margin-top">
                Agendar
              </IonButton>

              <IonToast
                isOpen={showToast}
                onDidDismiss={() => setShowToast(false)}
                message="¡Cita agendada exitosamente!"
                duration={2000}
                color="success"
              />
            </IonContent>
          </IonPage>
        </IonSplitPane>
      </IonReactRouter>
    </IonApp>
  );
};

export default App;

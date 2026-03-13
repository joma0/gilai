<script setup>
import { ref } from "vue";
import DashboardSection from "./DashboardSection.vue";
import Button from "./basics/Button.vue";

defineProps({});
</script>

<template>
  <!--Layout-->
  <div class="flex flex-col gap-y-8">
    <!--Affichage par défaut-->
    <div class="w-full grid grid-cols-12 gap-4">
      <!--Colonne gauche-->
      <div class="col-span-5 grid grid-cols-2 gap-4">
        <!--Dossier en bref-->
        <div
          class="w-full bg-white rounded-lg shadow-md border border-gray-200 p-6 hover:shadow-lg transition-shadow col-span-2"
        >
          <h2 class="text-xl font-bold text-gray-900 mb-4">
            Le dossier en bref
          </h2>
          <div class="flex flex-col gap-4">
            <div class="w-full">
              <h3 class="text-l font-bold text-gray-900 mb-4">
                Résumé du dossier
              </h3>
              <p class="text-gray-600 text-base leading-relaxed">
                Martin Dupont est un assuré présentant une incapacité partielle
                suite à un accident récent. Son dossier indique que la rente
                partielle a été accordée et que plusieurs demandes de
                réadaptation sont en cours d'examen. Les différents documents
                suggèrent qu'une réinsertion progressive, avec adaptation du
                poste et formation courte, serait adaptée à sa situation.
              </p>
            </div>
            <div class="w-full">
              <h3 class="text-l font-bold text-gray-900 mb-4">⚠️ Important</h3>
              <ol class="text-gray-600 text-base leading-relaxed">
                <li>
                  Toujours mettre son assistant social en copie lors de tout
                  email concernant le dossier.
                </li>
                <li>
                  Tout déplacement doit être validé au préalable par le médecin
                  de réadaptation.
                </li>
              </ol>
            </div>
          </div>
        </div>
        <!--Contact-->
        <div
          class="w-full bg-white rounded-lg shadow-md border border-gray-200 p-6 hover:shadow-lg transition-shadow col-span-2"
        >
          <h2 class="text-xl font-bold text-gray-900 mb-4">
            Contacter l'assuré
          </h2>
          <ol class="text-base flex flex-row gap-8">
            <li>
              <p class="text-xs text-gray-600">Téléphone</p>
              <p class="text-xs font-bold text-gray-900">+41 79 123 45 67</p>
            </li>
            <li>
              <p class="text-xs text-gray-600">Email</p>
              <p class="text-xs font-bold text-gray-900">
                martin.dupont@email.com
              </p>
            </li>
            <li>
              <p class="text-xs text-gray-600">Adresse</p>
              <p class="text-xs font-bold text-gray-900">
                Rue des Alpes 12, 1200 Genève
              </p>
            </li>
          </ol>
        </div>
      </div>

      <!--Colonne droite-->
      <div class="col-span-7">
        <!--Spécifique au collaborateur-->
        <div class="bg-white py-4 px-2 grid grid-cols-2 gap-y-12 gap-x-8">
          <!--Urgences-->
          <div class="w-full">
            <h3
              class="w-max text-l font-bold text-gray-900 mb-4 border-b-4 border-[var(--primary-color)] pb-1"
            >
              Urgences
            </h3>
            <ol
              class="text-gray-600 text-base leading-relaxed flex flex-col gap-2"
            >
              <li>
                Document justificatif manquant pour la demande de réadaptation
              </li>
            </ol>
          </div>

          <!--Demandes en cours-->
          <div class="w-full">
            <h3
              class="w-max text-l font-bold text-gray-900 mb-4 border-b-4 border-[var(--primary-color)] pb-1"
            >
              Demandes en cours
            </h3>
            <ol
              class="text-gray-600 text-base leading-relaxed flex flex-col gap-2"
            >
              <li>Facture rééducation physiothérapeutique 2025-01-13</li>
              <li>Recours refus de prestation complémentaire 2025-01-31</li>
              <li>Rapport juridique sur suspension de rente 2025-02-02</li>
            </ol>
          </div>

          <!--Dernières décisions-->
          <div class="w-full">
            <h3
              class="w-max text-l font-bold text-gray-900 mb-4 border-b-4 border-[var(--primary-color)] pb-1"
            >
              Dernières décisions
            </h3>
            <ol
              class="text-gray-600 text-base leading-relaxed flex flex-col gap-2"
            >
              <li>
                Refus de prestations complémentaires – 31 janvier 2025 : La
                demande de prestations complémentaires a été rejetée après
                examen du dossier. L’autorité estime que les critères
                d’éligibilité ne sont pas remplis au vu des informations
                financières et administratives disponibles.
              </li>
              <li>
                Suspension provisoire de la rente – 2 février 2025 : Une
                décision de suspension de la rente a été prononcée dans
                l’attente d’une réévaluation de la situation médicale et
                administrative. Cette mesure intervient dans le cadre d’un
                réexamen du droit aux prestations.
              </li>
            </ol>
          </div>

          <!--Prochains rendez-vous-->
          <div class="w-full">
            <h3
              class="w-max text-l font-bold text-gray-900 mb-4 border-b-4 border-[var(--primary-color)] pb-1"
            >
              Prochains rendez-vous
            </h3>
            <p>Aucun rendez-vous prévu</p>
          </div>
        </div>
      </div>
    </div>

    <!--Affichage complet-->
  </div>
</template>

<style scoped></style>

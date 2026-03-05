package com.serivce;

import java.time.LocalDate;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import com.entity.Employee;
import com.repository.EmployeeRepository;
@Service
public class BirthdaySchedular {
	@Autowired
    private EmployeeRepository employeeRepository;

    @Autowired
    private EmailService emailService;

    // Runs every day at 8 AM
    @Scheduled(cron = "0 1 6 * * ?")
    public void sendBirthdayEmails() {
        LocalDate today = LocalDate.now();
        List<Employee> employees = employeeRepository.findAll();

        for (Employee emp : employees) {
            if (emp.getDob() != null &&
                emp.getDob().getMonth() == today.getMonth() &&
                emp.getDob().getDayOfMonth() == today.getDayOfMonth()) {

                emailService.sendBirthdayEmail(emp.getEmail(), emp.getFirstname());
            }
        }
    }
}



package com.campus.events.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.campus.events.models.User;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    // This will help us later during login/authentication
    User findByEmail(String email);
}